import { FileSpreadsheet, PackageSearch, Plus } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'
import { AdminProductCards } from '@/components/admin/products/list/AdminProductCards'
import { AdminProductFilterBar } from '@/components/admin/products/list/AdminProductFilterBar'
import { AdminProductListError } from '@/components/admin/products/list/AdminProductListError'
import { AdminProductListSkeleton } from '@/components/admin/products/list/AdminProductListSkeleton'
import { AdminProductTable } from '@/components/admin/products/list/AdminProductTable'
import { ArchiveProductDialog } from '@/components/admin/products/list/ArchiveProductDialog'
import { RestoreProductDialog } from '@/components/admin/products/list/RestoreProductDialog'
import { Pagination } from '@/components/catalog/Pagination'
import { StateMessage } from '@/components/catalog/StateMessage'
import { buttonVariants } from '@/components/ui/button'
import { ADMIN_ROUTES } from '@/constants/routes'
import { useAdminCatalogOptions } from '@/hooks/admin/useAdminCatalogOptions'
import { useAdminProductFilters } from '@/hooks/admin/useAdminProductFilters'
import { useAdminProducts } from '@/hooks/admin/useAdminProducts'
import { toAdminProductApiParams } from '@/lib/adminProductQuery'
import { cn } from '@/lib/utils'
import type { AdminProductListItem } from '@/schemas/admin/product'

export default function AdminProductListPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { filters, updateFilters, clearFilters, searchResetSignal, activeCount } =
    useAdminProductFilters()
  const options = useAdminCatalogOptions()
  const apiParams = useMemo(() => toAdminProductApiParams(filters), [filters])
  const products = useAdminProducts(apiParams)
  const [archiveTarget, setArchiveTarget] = useState<AdminProductListItem | null>(null)
  const [restoreTarget, setRestoreTarget] = useState<AdminProductListItem | null>(null)

  const pagination = products.data?.pagination
  const isFiltered = filters.q !== '' || activeCount > 0

  // A shared URL (or archiving the last item of a page) can leave `page` past the last page.
  // Totals are trusted only from the current query, never from keepPreviousData placeholders.
  useEffect(() => {
    const hasFreshPagination = pagination !== undefined && !products.isPlaceholderData
    if (hasFreshPagination && pagination.totalPages > 0 && filters.page > pagination.totalPages) {
      updateFilters({ page: pagination.totalPages }, { replace: true })
    }
  }, [pagination, products.isPlaceholderData, filters.page, updateFilters])

  function handlePageChange(page: number) {
    updateFilters({ page })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function renderResults() {
    if (products.isPending) {
      return <AdminProductListSkeleton />
    }
    if (products.isError) {
      return <AdminProductListError error={products.error} onRetry={() => void products.refetch()} />
    }

    const { items, pagination: current } = products.data
    const isPastLastPage =
      items.length === 0 && current.totalPages > 0 && filters.page > current.totalPages
    if (isPastLastPage) {
      // The clamp effect is about to move to the last page; do not flash the empty state.
      return <AdminProductListSkeleton />
    }
    if (items.length === 0) {
      return (
        <StateMessage
          testId="admin-product-list-empty"
          icon={PackageSearch}
          title={t('admin.products.list.empty.title')}
          description={
            isFiltered
              ? t('admin.products.list.empty.filteredDescription')
              : t('admin.products.list.empty.description')
          }
          actionLabel={
            isFiltered ? t('admin.products.list.filters.clear') : t('admin.products.list.create')
          }
          onAction={isFiltered ? clearFilters : () => void navigate(ADMIN_ROUTES.PRODUCT_NEW)}
        />
      )
    }

    const view = {
      items,
      onArchive: setArchiveTarget,
      onRestore: setRestoreTarget,
    }
    return (
      <div className="flex flex-col gap-8">
        <div className={cn('transition-opacity', products.isPlaceholderData && 'opacity-60')}>
          <div className="hidden md:block">
            <AdminProductTable {...view} />
          </div>
          <div className="md:hidden">
            <AdminProductCards {...view} />
          </div>
        </div>
        <Pagination
          pagination={current}
          currentPage={filters.page}
          onPageChange={handlePageChange}
        />
      </div>
    )
  }

  return (
    <div data-testid="admin-product-list-page" className="flex flex-col gap-6">
      <AdminPageHeader
        title={t('admin.nav.products')}
        testId="admin-products-page"
        actions={
          <>
            <Link
              to={ADMIN_ROUTES.PRODUCT_IMPORT}
              data-testid="admin-product-import"
              className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-10 gap-2 px-4')}
            >
              <FileSpreadsheet aria-hidden />
              {t('admin.products.import.open')}
            </Link>
            <Link
              to={ADMIN_ROUTES.PRODUCT_NEW}
              data-testid="admin-product-create"
              className={cn(buttonVariants({ size: 'lg' }), 'h-10 gap-2 px-4')}
            >
              <Plus aria-hidden />
              {t('admin.products.list.create')}
            </Link>
          </>
        }
      />

      <AdminProductFilterBar
        filters={filters}
        options={options.data}
        canClear={isFiltered}
        searchResetSignal={searchResetSignal}
        onChange={updateFilters}
        onClear={clearFilters}
      />

      {pagination ? (
        <p data-testid="admin-result-count" role="status" className="text-sm text-muted-foreground">
          {t('admin.products.list.resultCount', { count: pagination.total })}
        </p>
      ) : null}

      <section>{renderResults()}</section>

      <ArchiveProductDialog product={archiveTarget} onClose={() => setArchiveTarget(null)} />
      <RestoreProductDialog product={restoreTarget} onClose={() => setRestoreTarget(null)} />
    </div>
  )
}

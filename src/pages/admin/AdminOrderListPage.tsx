import { CalendarX, PackageSearch } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { AdminErrorState } from '@/components/admin/AdminErrorState'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'
import { AdminOrderCards } from '@/components/admin/orders/AdminOrderCards'
import { AdminOrderFilterBar } from '@/components/admin/orders/AdminOrderFilterBar'
import { AdminOrderListSkeleton } from '@/components/admin/orders/AdminOrderListSkeleton'
import { AdminOrderRefreshError } from '@/components/admin/orders/AdminOrderRefreshError'
import { AdminOrderTable } from '@/components/admin/orders/AdminOrderTable'
import { Pagination } from '@/components/catalog/Pagination'
import { StateMessage } from '@/components/catalog/StateMessage'
import { useAdminOrderFilters } from '@/hooks/admin/useAdminOrderFilters'
import { useAdminOrders } from '@/hooks/admin/useAdminOrders'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { isDateRangeInvalid, lastPageOf, toAdminOrderApiParams } from '@/lib/adminOrderQuery'
import { cn } from '@/lib/utils'

export default function AdminOrderListPage() {
  const { t } = useTranslation()
  const language = useCurrentLanguage()
  const { filters, updateFilters, clearFilters, searchResetSignal, activeCount } =
    useAdminOrderFilters()
  const rangeInvalid = isDateRangeInvalid(filters)
  const apiParams = useMemo(() => toAdminOrderApiParams(filters), [filters])
  // The server answers 400 for from > to, so the request is not sent at all.
  const orders = useAdminOrders(apiParams, !rangeInvalid)

  const pagination = orders.data?.pagination
  const isFiltered = filters.q !== '' || activeCount > 0

  // A shared URL (or a status change moving the last row away) can leave `page` past the end;
  // with no results at all the last page is page 1.
  useEffect(() => {
    const hasFreshPagination = pagination !== undefined && !orders.isPlaceholderData
    if (hasFreshPagination && filters.page > lastPageOf(pagination.totalPages)) {
      updateFilters({ page: lastPageOf(pagination.totalPages) }, { replace: true })
    }
  }, [pagination, orders.isPlaceholderData, filters.page, updateFilters])

  function handlePageChange(page: number) {
    updateFilters({ page })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function renderResults() {
    if (rangeInvalid) {
      return (
        <StateMessage
          testId="admin-order-range-invalid"
          icon={CalendarX}
          title={t('admin.orders.list.rangeInvalid.title')}
          description={t('admin.orders.list.rangeInvalid.description')}
          actionLabel={t('admin.orders.list.rangeInvalid.action')}
          onAction={() => updateFilters({ from: '', to: '' })}
        />
      )
    }
    if (orders.isPending) {
      return <AdminOrderListSkeleton />
    }
    // A failed background refetch keeps the rows on screen; the banner above reports it.
    if (orders.isError && !orders.data) {
      return (
        <AdminErrorState
          error={orders.error}
          title={t('admin.orders.list.error.title')}
          onRetry={() => void orders.refetch()}
          testId="admin-order-list-error"
        />
      )
    }

    const { items, pagination: current } = orders.data
    const isPastLastPage = items.length === 0 && filters.page > lastPageOf(current.totalPages)
    if (isPastLastPage) {
      return <AdminOrderListSkeleton />
    }
    if (items.length === 0) {
      return (
        <StateMessage
          testId="admin-order-list-empty"
          icon={PackageSearch}
          title={t('admin.orders.list.empty.title')}
          description={
            isFiltered
              ? t('admin.orders.list.empty.filteredDescription')
              : t('admin.orders.list.empty.description')
          }
          actionLabel={isFiltered ? t('admin.orders.list.filters.clear') : undefined}
          onAction={isFiltered ? clearFilters : undefined}
        />
      )
    }

    const view = { items, language }
    return (
      <div className="flex flex-col gap-8">
        <div className={cn('transition-opacity', orders.isPlaceholderData && 'opacity-60')}>
          <div className="hidden md:block">
            <AdminOrderTable {...view} />
          </div>
          <div className="md:hidden">
            <AdminOrderCards {...view} />
          </div>
        </div>
        <Pagination pagination={current} currentPage={filters.page} onPageChange={handlePageChange} />
      </div>
    )
  }

  return (
    <div data-testid="admin-order-list-page" className="flex flex-col gap-6">
      <AdminPageHeader title={t('admin.nav.orders')} testId="admin-orders-page" />

      <AdminOrderFilterBar
        filters={filters}
        canClear={isFiltered}
        searchResetSignal={searchResetSignal}
        onChange={updateFilters}
        onClear={clearFilters}
      />

      {pagination && !rangeInvalid ? (
        <p
          data-testid="admin-order-result-count"
          role="status"
          className="text-sm text-muted-foreground"
        >
          {t('admin.orders.list.resultCount', { count: pagination.total })}
        </p>
      ) : null}

      {orders.isError && orders.data && !rangeInvalid ? (
        <AdminOrderRefreshError error={orders.error} onRetry={() => void orders.refetch()} />
      ) : null}

      <section>{renderResults()}</section>
    </div>
  )
}

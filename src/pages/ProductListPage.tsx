import { PackageSearch, SlidersHorizontal, TriangleAlert } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FilterPanel } from '@/components/catalog/filters/FilterPanel'
import { Pagination } from '@/components/catalog/Pagination'
import { ProductGrid, ProductGridSkeleton } from '@/components/catalog/ProductGrid'
import { SearchBox } from '@/components/catalog/SearchBox'
import { SortSelect } from '@/components/catalog/SortSelect'
import { StateMessage } from '@/components/catalog/StateMessage'
import { Button } from '@/components/ui/button'
import { useCatalogFilters } from '@/hooks/useCatalogFilters'
import { useProductFilters } from '@/hooks/useProductFilters'
import { useProducts } from '@/hooks/useProducts'
import { getCatalogErrorMessageKey } from '@/lib/apiErrorMessage'
import { dropUnknownSlugs } from '@/lib/catalogQuery'
import { cn } from '@/lib/utils'
import type { FilterPatch } from '@/types/catalog'

export default function ProductListPage() {
  const { t } = useTranslation()
  const { filters, updateFilters, clearFilters, searchResetSignal, activeCount } =
    useProductFilters()
  const filterOptions = useCatalogFilters()
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const options = filterOptions.data
  const isOptionsFresh = options !== undefined && !filterOptions.isPlaceholderData

  // Category/sport slugs are language-specific. Hold the product query until the current
  // language's options can validate them, then query with unknown slugs already stripped, so a
  // switch never sends the old language's slugs. If the options request fails we stop waiting
  // and let the API answer.
  const hasLanguageSlug = filters.category !== '' || filters.sport !== ''
  const canQueryProducts = !hasLanguageSlug || isOptionsFresh || filterOptions.isError
  const queryFilters = useMemo(
    () => (options && isOptionsFresh ? dropUnknownSlugs(filters, options) : filters),
    [filters, options, isOptionsFresh],
  )
  const products = useProducts(queryFilters, canQueryProducts)
  const pagination = products.data?.pagination
  const canClearAll = activeCount > 0 || filters.q !== ''

  // One effect, one URL write: two effects calling updateFilters in the same commit would
  // overwrite each other because both build from the same captured search params.
  useEffect(() => {
    const patch: FilterPatch = {}

    // Mirror the stripped slugs into the URL so it matches what is being queried.
    if (queryFilters.category !== filters.category) {
      patch.category = queryFilters.category
    }
    if (queryFilters.sport !== filters.sport) {
      patch.sport = queryFilters.sport
    }

    // A shared URL can point past the last page. Trust totals only from the current query,
    // never from keepPreviousData placeholders (Back button, language switch).
    const hasFreshPagination = pagination !== undefined && !products.isPlaceholderData
    if (hasFreshPagination && pagination.totalPages > 0 && filters.page > pagination.totalPages) {
      patch.page = pagination.totalPages
    }

    if (Object.keys(patch).length > 0) {
      updateFilters(patch, { replace: true })
    }
  }, [
    queryFilters,
    filters.category,
    filters.sport,
    filters.page,
    pagination,
    products.isPlaceholderData,
    updateFilters,
  ])

  function handlePageChange(page: number) {
    updateFilters({ page })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function renderResults() {
    if (products.isPending) {
      return <ProductGridSkeleton />
    }
    if (products.isError) {
      return (
        <StateMessage
          testId="product-list-error"
          icon={TriangleAlert}
          title={t('catalog.error.title')}
          description={t(getCatalogErrorMessageKey(products.error))}
          actionLabel={t('catalog.error.retry')}
          onAction={() => void products.refetch()}
        />
      )
    }
    const { items, pagination: current } = products.data
    const isPastLastPage = items.length === 0 && current.totalPages > 0 && filters.page > current.totalPages
    if (isPastLastPage) {
      // The clamp effect is about to move us to the last page; do not flash "no products".
      return <ProductGridSkeleton />
    }
    if (items.length === 0) {
      return (
        <StateMessage
          testId="product-list-empty"
          icon={PackageSearch}
          title={t('catalog.empty.title')}
          description={t('catalog.empty.description')}
          actionLabel={canClearAll ? t('catalog.empty.action') : undefined}
          onAction={canClearAll ? () => clearFilters(true) : undefined}
        />
      )
    }
    return (
      <div className="flex flex-col gap-10">
        <div className={cn('transition-opacity', products.isPlaceholderData && 'opacity-60')}>
          <ProductGrid products={products.data.items} />
        </div>
        <Pagination
          pagination={products.data.pagination}
          currentPage={filters.page}
          onPageChange={handlePageChange}
        />
      </div>
    )
  }

  return (
    <div data-testid="product-list-page" className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-5xl font-bold uppercase leading-none">
          {t('catalog.title')}
        </h1>
        {pagination ? (
          <p
            data-testid="result-count"
            role="status"
            className="text-sm text-muted-foreground"
          >
            {t('catalog.resultCount', { count: pagination.total })}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchBox
          value={filters.q}
          resetSignal={searchResetSignal}
          onSearch={(q) => updateFilters({ q }, { replace: true })}
        />
        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <Button
            variant="outline"
            size="lg"
            className="h-10 gap-2 px-3 lg:hidden"
            aria-expanded={isFilterOpen}
            aria-controls="catalog-filters"
            data-testid="filter-toggle"
            onClick={() => setIsFilterOpen((open) => !open)}
          >
            <SlidersHorizontal aria-hidden />
            {isFilterOpen ? t('catalog.filters.hide') : t('catalog.filters.show')}
            {activeCount > 0 ? (
              <span className="grid size-5 place-items-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                {activeCount}
              </span>
            ) : null}
          </Button>
          <SortSelect
            value={filters.sort}
            options={options?.sorts}
            onChange={(sort) => updateFilters({ sort })}
          />
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <aside
          id="catalog-filters"
          className={cn(
            isFilterOpen ? 'block' : 'hidden',
            'lg:sticky lg:top-24 lg:block lg:max-h-[calc(100svh-7rem)] lg:self-start lg:overflow-y-auto lg:pr-2',
          )}
        >
          <FilterPanel
            filters={filters}
            options={options}
            isError={filterOptions.isError}
            activeCount={activeCount}
            onChange={updateFilters}
            onClear={() => clearFilters()}
          />
        </aside>
        <section>{renderResults()}</section>
      </div>
    </div>
  )
}

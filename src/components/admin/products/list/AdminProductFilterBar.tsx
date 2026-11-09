import { FilterX } from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { SearchBox } from '@/components/catalog/SearchBox'
import { Button } from '@/components/ui/button'
import { ADMIN_PRODUCT_STATUSES, type AdminProductStatus } from '@/constants/admin'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { brandOptions, categoryOptions, statusOptions } from '@/lib/adminProductOptions'
import type { AdminCatalogOptions } from '@/schemas/admin/options'
import type { AdminProductFilterPatch, AdminProductFilters } from '@/types/adminProductFilters'
import { AdminFilterSelect } from './AdminFilterSelect'
import { AdminSortSelect } from './AdminSortSelect'

interface AdminProductFilterBarProps {
  filters: AdminProductFilters
  options: AdminCatalogOptions | undefined
  canClear: boolean
  /** Changes when the filters are cleared, so the search box drops a pending draft. */
  searchResetSignal: number
  onChange: (patch: AdminProductFilterPatch, options?: { replace?: boolean }) => void
  onClear: () => void
}

function toStatus(value: string): AdminProductStatus | '' {
  return ADMIN_PRODUCT_STATUSES.find((status) => status === value) ?? ''
}

export function AdminProductFilterBar({
  filters,
  options,
  canClear,
  searchResetSignal,
  onChange,
  onClear,
}: AdminProductFilterBarProps) {
  const { t } = useTranslation()
  const language = useCurrentLanguage()
  const statuses = useMemo(() => statusOptions(t), [t])
  const brands = useMemo(() => brandOptions(options), [options])
  const categories = useMemo(() => categoryOptions(options, language), [options, language])

  return (
    <div data-testid="admin-product-filters" className="flex flex-col gap-3">
      <SearchBox
        value={filters.q}
        resetSignal={searchResetSignal}
        label={t('admin.products.list.search.label')}
        placeholder={t('admin.products.list.search.placeholder')}
        onSearch={(q) => onChange({ q }, { replace: true })}
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <AdminFilterSelect
          label={t('admin.products.list.filters.status')}
          allLabel={t('admin.products.list.filters.allStatuses')}
          value={filters.status}
          options={statuses}
          testId="admin-status-filter"
          onChange={(value) => onChange({ status: toStatus(value) })}
        />
        <AdminFilterSelect
          label={t('admin.products.list.filters.brand')}
          allLabel={t('admin.products.list.filters.allBrands')}
          value={filters.brand}
          options={brands}
          testId="admin-brand-filter"
          onChange={(brand) => onChange({ brand })}
        />
        <AdminFilterSelect
          label={t('admin.products.list.filters.category')}
          allLabel={t('admin.products.list.filters.allCategories')}
          value={filters.category}
          options={categories}
          testId="admin-category-filter"
          onChange={(category) => onChange({ category })}
        />
        <AdminSortSelect value={filters.sort} onChange={(sort) => onChange({ sort })} />
      </div>
      {canClear ? (
        <Button
          variant="ghost"
          size="lg"
          className="h-9 w-fit gap-2 px-3"
          data-testid="admin-clear-filters"
          onClick={onClear}
        >
          <FilterX aria-hidden />
          {t('admin.products.list.filters.clear')}
        </Button>
      ) : null}
    </div>
  )
}

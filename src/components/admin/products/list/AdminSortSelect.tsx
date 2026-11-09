import { useTranslation } from 'react-i18next'
import { ADMIN_PRODUCT_SORTS, type AdminProductSort } from '@/constants/admin'
import { ADMIN_SORT_LABEL_KEYS } from '@/constants/adminProductList'

interface AdminSortSelectProps {
  value: AdminProductSort
  onChange: (sort: AdminProductSort) => void
}

function isSort(value: string): value is AdminProductSort {
  return ADMIN_PRODUCT_SORTS.some((candidate) => candidate === value)
}

export function AdminSortSelect({ value, onChange }: AdminSortSelectProps) {
  const { t } = useTranslation()

  return (
    <label className="flex min-w-0 flex-col gap-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
      {t('admin.products.list.filters.sort')}
      <select
        value={value}
        data-testid="admin-sort-select"
        onChange={(event) => {
          const next = event.target.value
          if (isSort(next)) {
            onChange(next)
          }
        }}
        className="h-10 w-full min-w-0 rounded-md border border-input bg-card px-3 text-sm font-medium normal-case tracking-normal text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {ADMIN_PRODUCT_SORTS.map((sort) => (
          <option key={sort} value={sort}>
            {t(ADMIN_SORT_LABEL_KEYS[sort])}
          </option>
        ))}
      </select>
    </label>
  )
}

import { FilterX } from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { AdminFilterSelect } from '@/components/admin/products/list/AdminFilterSelect'
import { SearchBox } from '@/components/catalog/SearchBox'
import { Button } from '@/components/ui/button'
import {
  ADMIN_FIELD_CONTROL_CLASS,
  ADMIN_FIELD_LABEL_CLASS,
  ADMIN_ORDER_FILTER_PARAM,
  ADMIN_ORDER_SORT_LABEL_KEYS,
  ADMIN_ORDER_SORTS,
  type AdminOrderSort,
} from '@/constants/adminOrders'
import { ORDER_STATUS_LABEL_KEYS, ORDER_STATUSES, type OrderStatus } from '@/constants/order'
import type { AdminOrderFilterPatch, AdminOrderFilters } from '@/types/adminOrder'

interface AdminOrderFilterBarProps {
  filters: AdminOrderFilters
  canClear: boolean
  /** Changes when the filters are cleared, so the search box drops a pending draft. */
  searchResetSignal: number
  onChange: (patch: AdminOrderFilterPatch, options?: { replace?: boolean }) => void
  onClear: () => void
}

function toStatus(value: string): OrderStatus | '' {
  return ORDER_STATUSES.find((status) => status === value) ?? ''
}

function toSort(value: string): AdminOrderSort | null {
  return ADMIN_ORDER_SORTS.find((sort) => sort === value) ?? null
}

export function AdminOrderFilterBar({
  filters,
  canClear,
  searchResetSignal,
  onChange,
  onClear,
}: AdminOrderFilterBarProps) {
  const { t } = useTranslation()
  const statuses = useMemo(
    () => ORDER_STATUSES.map((status) => ({ value: status, label: t(ORDER_STATUS_LABEL_KEYS[status]) })),
    [t],
  )

  return (
    <div data-testid="admin-order-filters" className="flex flex-col gap-3">
      <SearchBox
        value={filters.q}
        resetSignal={searchResetSignal}
        label={t('admin.orders.list.search.label')}
        placeholder={t('admin.orders.list.search.placeholder')}
        onSearch={(q) => onChange({ q }, { replace: true })}
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <AdminFilterSelect
          label={t('admin.orders.list.filters.status')}
          allLabel={t('admin.orders.list.filters.allStatuses')}
          value={filters.status}
          options={statuses}
          testId="admin-order-status-filter"
          onChange={(value) => onChange({ status: toStatus(value) })}
        />
        <label className={ADMIN_FIELD_LABEL_CLASS}>
          {t('admin.orders.list.filters.from')}
          <input
            type="date"
            name={ADMIN_ORDER_FILTER_PARAM.FROM}
            value={filters.from}
            max={filters.to || undefined}
            data-testid="admin-order-from"
            onChange={(event) => onChange({ from: event.target.value })}
            className={ADMIN_FIELD_CONTROL_CLASS}
          />
        </label>
        <label className={ADMIN_FIELD_LABEL_CLASS}>
          {t('admin.orders.list.filters.to')}
          <input
            type="date"
            name={ADMIN_ORDER_FILTER_PARAM.TO}
            value={filters.to}
            min={filters.from || undefined}
            data-testid="admin-order-to"
            onChange={(event) => onChange({ to: event.target.value })}
            className={ADMIN_FIELD_CONTROL_CLASS}
          />
        </label>
        <label className={ADMIN_FIELD_LABEL_CLASS}>
          {t('admin.orders.list.filters.sort')}
          <select
            value={filters.sort}
            name={ADMIN_ORDER_FILTER_PARAM.SORT}
            data-testid="admin-order-sort"
            onChange={(event) => {
              const sort = toSort(event.target.value)
              if (sort) {
                onChange({ sort })
              }
            }}
            className={ADMIN_FIELD_CONTROL_CLASS}
          >
            {ADMIN_ORDER_SORTS.map((sort) => (
              <option key={sort} value={sort}>
                {t(ADMIN_ORDER_SORT_LABEL_KEYS[sort])}
              </option>
            ))}
          </select>
        </label>
      </div>
      {canClear ? (
        <Button
          variant="ghost"
          size="lg"
          className="h-9 w-fit gap-2 px-3"
          data-testid="admin-order-clear-filters"
          onClick={onClear}
        >
          <FilterX aria-hidden />
          {t('admin.orders.list.filters.clear')}
        </Button>
      ) : null}
    </div>
  )
}

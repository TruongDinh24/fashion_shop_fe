import { useTranslation } from 'react-i18next'
import { SORT_VALUES, type SortValue } from '@/constants/catalog'
import { sortLabel } from '@/lib/enumLabels'

interface SortSelectProps {
  value: SortValue
  options?: readonly string[]
  onChange: (sort: SortValue) => void
}

function isSortValue(value: string): value is SortValue {
  return SORT_VALUES.some((candidate) => candidate === value)
}

export function SortSelect({ value, options = SORT_VALUES, onChange }: SortSelectProps) {
  const { t } = useTranslation()
  // Keep the active sort selectable even if the server list does not include it.
  const sortable = Array.from(new Set([value, ...options.filter(isSortValue)]))

  return (
    <label className="flex items-center gap-2 text-sm whitespace-nowrap">
      <span className="sr-only sm:not-sr-only text-muted-foreground">
        {t('catalog.sort.label')}
      </span>
      <select
        value={value}
        data-testid="sort-select"
        onChange={(event) => {
          const next = event.target.value
          if (isSortValue(next)) {
            onChange(next)
          }
        }}
        className="h-10 rounded-md border border-input bg-card px-3 text-sm font-medium outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {sortable.map((option) => (
          <option key={option} value={option}>
            {sortLabel(t, option)}
          </option>
        ))}
      </select>
    </label>
  )
}

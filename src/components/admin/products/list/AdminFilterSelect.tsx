import type { SelectOption } from '@/lib/adminProductOptions'

interface AdminFilterSelectProps {
  label: string
  value: string
  /** Label of the empty choice ("All ..."). */
  allLabel: string
  options: readonly SelectOption[]
  onChange: (value: string) => void
  testId: string
}

export function AdminFilterSelect({
  label,
  value,
  allLabel,
  options,
  onChange,
  testId,
}: AdminFilterSelectProps) {
  // A URL can carry a value the options do not list (options still loading, or a stale link):
  // keep it visible so the select never silently shows "All" while a filter is applied.
  const hasValue = value === '' || options.some((option) => option.value === value)

  return (
    <label className="flex min-w-0 flex-col gap-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
      {label}
      <select
        value={value}
        data-testid={testId}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 w-full min-w-0 rounded-md border border-input bg-card px-3 text-sm font-medium normal-case tracking-normal text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <option value="">{allLabel}</option>
        {hasValue ? null : <option value={value}>{value}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

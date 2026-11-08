import { FilterSection } from '@/components/catalog/filters/FilterSection'
import { cn } from '@/lib/utils'

export interface ChipOption {
  value: string
  label: string
}

interface ChipFilterProps {
  title: string
  name: string
  options: readonly ChipOption[]
  selected: string
  onSelect: (value: string) => void
}

export function ChipFilter({ title, name, options, selected, onSelect }: ChipFilterProps) {
  if (options.length === 0) {
    return null
  }

  return (
    <FilterSection title={title} testId={`filter-${name}`}>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isSelected = selected === option.value

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isSelected}
              data-testid={`filter-${name}-${option.value}`}
              onClick={() => onSelect(isSelected ? '' : option.value)}
              className={cn(
                'min-w-10 rounded-md border px-3 py-1.5 text-sm font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50',
                isSelected
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border bg-card hover:border-foreground',
              )}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </FilterSection>
  )
}

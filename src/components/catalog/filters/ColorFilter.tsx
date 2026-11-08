import { Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { FilterSection } from '@/components/catalog/filters/FilterSection'
import { cn } from '@/lib/utils'
import type { CatalogFilters } from '@/schemas/catalog'

interface ColorFilterProps {
  colors: CatalogFilters['colors']
  selected: string
  onSelect: (code: string) => void
}

export function ColorFilter({ colors, selected, onSelect }: ColorFilterProps) {
  const { t } = useTranslation()

  if (colors.length === 0) {
    return null
  }

  return (
    <FilterSection title={t('catalog.filters.color')} testId="filter-color">
      <div className="flex flex-wrap gap-3">
        {colors.map((color) => {
          const isSelected = selected === color.code

          return (
            <button
              key={color.code}
              type="button"
              title={color.label}
              aria-label={color.label}
              aria-pressed={isSelected}
              data-testid={`filter-color-${color.code}`}
              onClick={() => onSelect(isSelected ? '' : color.code)}
              className={cn(
                'grid size-9 place-items-center rounded-full border border-border outline-none ring-offset-2 transition-shadow focus-visible:ring-2 focus-visible:ring-ring',
                isSelected && 'ring-2 ring-accent',
              )}
              style={{ backgroundColor: color.hex }}
            >
              {isSelected ? (
                <Check
                  className="size-4 mix-blend-difference text-white"
                  aria-hidden
                />
              ) : null}
            </button>
          )
        })}
      </div>
    </FilterSection>
  )
}

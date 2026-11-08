import { useTranslation } from 'react-i18next'
import { CategoryFilter } from '@/components/catalog/filters/CategoryFilter'
import { ChipFilter } from '@/components/catalog/filters/ChipFilter'
import { ColorFilter } from '@/components/catalog/filters/ColorFilter'
import { OptionListFilter } from '@/components/catalog/filters/OptionListFilter'
import { PriceFilter } from '@/components/catalog/filters/PriceFilter'
import { Button } from '@/components/ui/button'
import { genderLabel } from '@/lib/enumLabels'
import type { CatalogFilters } from '@/schemas/catalog'
import type { FilterPatch, ProductFilters } from '@/types/catalog'

interface FilterPanelProps {
  filters: ProductFilters
  options: CatalogFilters | undefined
  isError: boolean
  activeCount: number
  onChange: (patch: FilterPatch) => void
  onClear: () => void
}

export function FilterPanel({
  filters,
  options,
  isError,
  activeCount,
  onChange,
  onClear,
}: FilterPanelProps) {
  const { t } = useTranslation()

  return (
    <div data-testid="filter-panel" className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-2xl font-bold uppercase">{t('catalog.filters.title')}</h2>
        {activeCount > 0 ? (
          <Button variant="link" size="sm" data-testid="filter-clear" onClick={onClear}>
            {t('catalog.filters.clear')}
          </Button>
        ) : null}
      </div>

      {isError ? (
        <p role="alert" className="text-sm text-destructive">
          {t('catalog.filters.loadFailed')}
        </p>
      ) : null}

      {options ? (
        <>
          <CategoryFilter
            categories={options.categories}
            selected={filters.category}
            onSelect={(category) => onChange({ category })}
          />
          <OptionListFilter
            title={t('catalog.filters.brand')}
            name="brand"
            options={options.brands}
            selected={filters.brand}
            onSelect={(brand) => onChange({ brand })}
          />
          <OptionListFilter
            title={t('catalog.filters.sport')}
            name="sport"
            options={options.sports}
            selected={filters.sport}
            onSelect={(sport) => onChange({ sport })}
          />
          <ChipFilter
            title={t('catalog.filters.gender')}
            name="gender"
            options={options.genders.map((value) => ({ value, label: genderLabel(t, value) }))}
            selected={filters.gender}
            onSelect={(gender) => onChange({ gender })}
          />
          <ChipFilter
            title={t('catalog.filters.size')}
            name="size"
            options={options.sizes.map((value) => ({ value, label: value }))}
            selected={filters.size}
            onSelect={(size) => onChange({ size })}
          />
          <ColorFilter
            colors={options.colors}
            selected={filters.color}
            onSelect={(color) => onChange({ color })}
          />
          {options.price ? (
            <PriceFilter
              key={`${filters.minPrice}-${filters.maxPrice}`}
              bounds={options.price}
              minPrice={filters.minPrice}
              maxPrice={filters.maxPrice}
              onApply={onChange}
            />
          ) : null}
          <p className="text-xs text-muted-foreground">{t('catalog.filters.variantHint')}</p>
        </>
      ) : null}
    </div>
  )
}

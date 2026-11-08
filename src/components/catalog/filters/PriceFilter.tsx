import { useId, useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { FilterSection } from '@/components/catalog/filters/FilterSection'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PRICE_INPUT_STEP } from '@/constants/catalog'

interface PriceFilterProps {
  bounds: { min: number; max: number }
  minPrice: number | null
  maxPrice: number | null
  onApply: (range: { minPrice: number | null; maxPrice: number | null }) => void
}

interface ParsedPrice {
  value: number | null
  isValid: boolean
}

/** Empty is valid (no bound). Anything that is not a non-negative number is invalid, never silently dropped. */
function parsePrice(text: string): ParsedPrice {
  if (text.trim() === '') {
    return { value: null, isValid: true }
  }
  const parsed = Number(text)
  return Number.isFinite(parsed) && parsed >= 0
    ? { value: Math.round(parsed), isValid: true }
    : { value: null, isValid: false }
}

/** Remount with a `key` derived from the applied range so external URL changes reset the drafts. */
export function PriceFilter({ bounds, minPrice, maxPrice, onApply }: PriceFilterProps) {
  const { t } = useTranslation()
  const errorId = useId()
  const [minDraft, setMinDraft] = useState(minPrice === null ? '' : String(minPrice))
  const [maxDraft, setMaxDraft] = useState(maxPrice === null ? '' : String(maxPrice))

  const min = parsePrice(minDraft)
  const max = parsePrice(maxDraft)
  const hasNegativeOrNaN = !min.isValid || !max.isValid
  const isInverted = min.value !== null && max.value !== null && min.value > max.value
  const errorKey = hasNegativeOrNaN
    ? 'catalog.filters.priceNegative'
    : isInverted
      ? 'catalog.filters.priceInvalid'
      : null

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!errorKey) {
      onApply({ minPrice: min.value, maxPrice: max.value })
    }
  }

  return (
    <FilterSection title={t('catalog.filters.price')} testId="filter-price">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-2">
          <label className="flex flex-col gap-1 text-xs text-muted-foreground">
            {t('catalog.filters.priceMin')}
            <Input
              type="number"
              inputMode="numeric"
              min={0}
              step={PRICE_INPUT_STEP}
              name="minPrice"
              value={minDraft}
              placeholder={String(bounds.min)}
              data-testid="filter-price-min"
              aria-invalid={!min.isValid || isInverted}
              aria-describedby={errorKey ? errorId : undefined}
              onChange={(event) => setMinDraft(event.target.value)}
            />
          </label>
          <label className="flex flex-col gap-1 text-xs text-muted-foreground">
            {t('catalog.filters.priceMax')}
            <Input
              type="number"
              inputMode="numeric"
              min={0}
              step={PRICE_INPUT_STEP}
              name="maxPrice"
              value={maxDraft}
              placeholder={String(bounds.max)}
              data-testid="filter-price-max"
              aria-invalid={!max.isValid || isInverted}
              aria-describedby={errorKey ? errorId : undefined}
              onChange={(event) => setMaxDraft(event.target.value)}
            />
          </label>
        </div>
        {errorKey ? (
          <p id={errorId} role="alert" className="text-xs text-destructive">
            {t(errorKey)}
          </p>
        ) : null}
        <Button
          type="submit"
          variant="outline"
          size="lg"
          disabled={errorKey !== null}
          data-testid="filter-price-apply"
        >
          {t('catalog.filters.priceApply')}
        </Button>
      </form>
    </FilterSection>
  )
}

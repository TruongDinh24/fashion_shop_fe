import { Minus, Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { MIN_QTY } from '@/constants/cart'

const ARIA_DISABLED_CLASSES = 'aria-disabled:cursor-not-allowed aria-disabled:opacity-50'

interface QuantityStepperProps {
  value: number
  max: number
  onChange: (next: number) => void
  testId?: string
}

/** Minus / value / plus. Bounds are enforced here and again in the store. */
export function QuantityStepper({ value, max, onChange, testId }: QuantityStepperProps) {
  const { t } = useTranslation()
  const atMin = value <= MIN_QTY
  const atMax = value >= max

  return (
    <div
      role="group"
      aria-label={t('cart.quantity')}
      data-testid={testId}
      className="inline-flex items-center rounded-lg border border-border"
    >
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={t('cart.decrease')}
        data-testid="qty-decrease"
        disabled={atMin}
        onClick={() => onChange(value - 1)}
      >
        <Minus aria-hidden />
      </Button>
      <span
        aria-live="polite"
        data-testid="qty-value"
        className="min-w-8 text-center text-sm font-semibold tabular-nums"
      >
        {value}
      </span>
      {/* Stays focusable/hoverable when at max (aria-disabled), so the "max reached" hint is reachable. */}
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={t('cart.increase')}
        title={atMax ? t('cart.maxReached') : undefined}
        data-testid="qty-increase"
        disabled={atMax}
        focusableWhenDisabled
        className={ARIA_DISABLED_CLASSES}
        onClick={() => onChange(value + 1)}
      >
        <Plus aria-hidden />
      </Button>
    </div>
  )
}

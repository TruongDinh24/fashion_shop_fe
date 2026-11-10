import { useTranslation } from 'react-i18next'
import { ProductImage } from '@/components/catalog/ProductImage'
import { Button } from '@/components/ui/button'
import { MAX_ORDER_LINES } from '@/constants/cart'
import { CHECKOUT_THUMB_ASPECT } from '@/constants/checkout'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { formatPrice } from '@/lib/formatPrice'
import { cn } from '@/lib/utils'
import type { CartLine } from '@/schemas/cart'

interface CheckoutSummaryProps {
  lines: readonly CartLine[]
  subtotal: number
  isPending: boolean
  onEditCart: () => void
}

/**
 * Read-only cart recap with the submit button. Prices are the ones stored in the cart:
 * the server recomputes everything, so the note says the final amount comes with the order.
 */
export function CheckoutSummary({ lines, subtotal, isPending, onEditCart }: CheckoutSummaryProps) {
  const { t } = useTranslation()
  const lang = useCurrentLanguage()
  const tooManyLines = lines.length > MAX_ORDER_LINES

  return (
    <aside
      aria-labelledby="checkout-summary-title"
      data-testid="checkout-summary"
      className="flex flex-col gap-4 border-2 border-foreground p-4 sm:p-5 lg:sticky lg:top-24"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h2
          id="checkout-summary-title"
          className="font-heading text-2xl font-bold uppercase leading-none"
        >
          {t('checkout.summaryTitle')}
        </h2>
        <Button
          type="button"
          variant="link"
          size="sm"
          data-testid="checkout-edit-cart"
          onClick={onEditCart}
          className="h-auto px-0 text-accent"
        >
          {t('checkout.editCart')}
        </Button>
      </div>

      <ul className="max-h-80 divide-y divide-border overflow-y-auto">
        {lines.map((line) => (
          <li key={line.variantId} data-testid="checkout-line" className="flex gap-3 py-3">
            <div className={cn('w-14 shrink-0 overflow-hidden rounded-md bg-muted', CHECKOUT_THUMB_ASPECT)}>
              <ProductImage src={line.imageUrl} alt={line.name} />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <p className="line-clamp-2 text-sm font-semibold leading-tight">{line.name}</p>
              <p className="text-xs text-muted-foreground">
                {t('cart.variant', { color: line.colorLabel, size: line.size })}
              </p>
              <div className="mt-auto flex items-center justify-between gap-2 text-xs">
                <span>{t('checkout.lineQuantity', { count: line.quantity })}</span>
                <span className="font-semibold tabular-nums">
                  {formatPrice(line.unitPrice * line.quantity, lang)}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex items-baseline justify-between gap-4 border-t border-border pt-4">
        <span className="text-sm font-semibold uppercase tracking-wider">
          {t('checkout.subtotal')}
        </span>
        <span data-testid="checkout-subtotal" className="text-xl font-bold tabular-nums">
          {formatPrice(subtotal, lang)}
        </span>
      </div>
      <p className="text-xs text-muted-foreground">{t('checkout.totalsNote')}</p>

      {tooManyLines ? (
        <p role="alert" data-testid="checkout-too-many-lines" className="text-sm text-destructive">
          {t('checkout.tooManyLines', { max: MAX_ORDER_LINES })}
        </p>
      ) : null}

      <Button
        type="submit"
        size="lg"
        disabled={isPending || tooManyLines}
        aria-busy={isPending || undefined}
        data-testid="checkout-submit"
        className="h-12 w-full bg-accent font-heading text-lg font-bold uppercase tracking-wide text-accent-foreground hover:bg-accent/85"
      >
        {isPending ? t('checkout.submitting') : t('checkout.submit')}
      </Button>
    </aside>
  )
}

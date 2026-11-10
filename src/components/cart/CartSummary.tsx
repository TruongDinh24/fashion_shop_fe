import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { formatPrice } from '@/lib/formatPrice'
import { selectCartSubtotal, useCartStore } from '@/stores/cartStore'

/** Subtotal and a checkout button that stays disabled until checkout exists. */
export function CartSummary() {
  const { t } = useTranslation()
  const lang = useCurrentLanguage()
  const subtotal = useCartStore(selectCartSubtotal)
  const soonNoteId = useId()

  return (
    <div data-testid="cart-summary" className="flex flex-col gap-3 border-t border-border p-4">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm font-semibold uppercase tracking-wider">{t('cart.subtotal')}</span>
        <span data-testid="cart-subtotal" className="text-xl font-bold tabular-nums">
          {formatPrice(subtotal, lang)}
        </span>
      </div>
      <p className="text-xs text-muted-foreground">{t('cart.shippingNote')}</p>
      <Button
        size="lg"
        disabled
        aria-describedby={soonNoteId}
        data-testid="cart-checkout"
        className="h-12 w-full font-heading text-lg font-bold uppercase tracking-wide"
      >
        {t('cart.checkout')}
      </Button>
      <p
        id={soonNoteId}
        className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground"
      >
        {t('cart.checkoutSoon')}
      </p>
    </div>
  )
}

import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import { Button } from '@/components/ui/button'
import { MAX_ORDER_LINES } from '@/constants/cart'
import { ROUTES } from '@/constants/routes'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { formatPrice } from '@/lib/formatPrice'
import { selectCartLines, selectCartSubtotal, useCartStore } from '@/stores/cartStore'

/** Subtotal and the "Place order" button. Rendered only when the cart has lines. */
export function CartSummary() {
  const { t } = useTranslation()
  const lang = useCurrentLanguage()
  const navigate = useNavigate()
  const lines = useCartStore(selectCartLines)
  const subtotal = useCartStore(selectCartSubtotal)
  const close = useCartStore((state) => state.close)
  const tooManyLines = lines.length > MAX_ORDER_LINES

  // Login is checked by the checkout route itself, which brings the shopper back afterwards.
  const goToCheckout = () => {
    close()
    void navigate(ROUTES.CHECKOUT)
  }

  return (
    <div data-testid="cart-summary" className="flex flex-col gap-3 border-t border-border p-4">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm font-semibold uppercase tracking-wider">{t('cart.subtotal')}</span>
        <span data-testid="cart-subtotal" className="text-xl font-bold tabular-nums">
          {formatPrice(subtotal, lang)}
        </span>
      </div>
      <p className="text-xs text-muted-foreground">{t('cart.shippingNote')}</p>
      {tooManyLines ? (
        <p role="alert" data-testid="cart-too-many-lines" className="text-xs text-destructive">
          {t('cart.tooManyLines', { max: MAX_ORDER_LINES })}
        </p>
      ) : null}
      <Button
        size="lg"
        data-testid="cart-place-order"
        disabled={tooManyLines}
        onClick={goToCheckout}
        className="h-12 w-full bg-accent font-heading text-lg font-bold uppercase tracking-wide text-accent-foreground hover:bg-accent/85"
      >
        {t('cart.placeOrder')}
      </Button>
    </div>
  )
}

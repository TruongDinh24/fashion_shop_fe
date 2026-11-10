import { Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { QuantityStepper } from '@/components/cart/QuantityStepper'
import { ProductImage } from '@/components/catalog/ProductImage'
import { Button } from '@/components/ui/button'
import { CART_THUMB_ASPECT } from '@/constants/cart'
import { productDetailPath } from '@/constants/routes'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { getLineMax } from '@/lib/cart'
import { formatPrice } from '@/lib/formatPrice'
import { cn } from '@/lib/utils'
import type { CartLine } from '@/schemas/cart'
import { useCartStore } from '@/stores/cartStore'

interface CartLineItemProps {
  line: CartLine
}

export function CartLineItem({ line }: CartLineItemProps) {
  const { t } = useTranslation()
  const lang = useCurrentLanguage()
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const close = useCartStore((state) => state.close)
  const detailPath = productDetailPath(line.slug)
  const lineMax = getLineMax(line)
  const isAtMax = line.quantity >= lineMax
  const variantLabel =t('cart.variant', { color: line.colorLabel, size: line.size })

  return (
    <li data-testid="cart-line" className="flex gap-3 py-4">
      <Link
        to={detailPath}
        onClick={close}
        tabIndex={-1}
        aria-hidden
        className={cn('w-20 shrink-0 overflow-hidden rounded-md bg-muted', CART_THUMB_ASPECT)}
      >
        <ProductImage src={line.imageUrl} alt={line.name} />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              to={detailPath}
              onClick={close}
              data-testid="cart-line-name"
              className="line-clamp-2 font-heading text-base font-bold uppercase leading-tight hover:underline"
            >
              {line.name}
            </Link>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
              <span
                aria-hidden
                className="inline-block size-3 rounded-full border border-border"
                style={{ backgroundColor: line.colorHex }}
              />
              {variantLabel}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={t('cart.remove', { name: line.name, variant: variantLabel })}
            data-testid="cart-line-remove"
            onClick={() => removeItem(line.variantId)}
          >
            <Trash2 aria-hidden />
          </Button>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2">
          <QuantityStepper
            value={line.quantity}
            max={lineMax}
            onChange={(next) => updateQuantity(line.variantId, next)}
          />
          <span data-testid="cart-line-total" className="text-sm font-semibold tabular-nums">
            {formatPrice(line.unitPrice * line.quantity, lang)}
          </span>
        </div>
        {isAtMax ? (
          <p data-testid="cart-line-max" className="text-xs text-muted-foreground">
            {t('cart.maxReached')}
          </p>
        ) : null}
      </div>
    </li>
  )
}

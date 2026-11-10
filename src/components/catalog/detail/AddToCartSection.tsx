import { ShoppingBag } from 'lucide-react'
import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { ADD_TO_CART_BLOCK } from '@/constants/cart'
import { useAddToCart } from '@/hooks/useAddToCart'
import type { ProductDetail, ProductVariant } from '@/schemas/catalog'

interface AddToCartSectionProps {
  product: ProductDetail
  variant: ProductVariant | undefined
}

export function AddToCartSection({ product, variant }: AddToCartSectionProps) {
  const { t } = useTranslation()
  const hintId = useId()
  const { inCartQuantity, blockReason, add } = useAddToCart(product, variant)

  const hint =
    blockReason === ADD_TO_CART_BLOCK.NO_VARIANT
      ? t('catalog.detail.selectVariantFirst')
      : blockReason === ADD_TO_CART_BLOCK.LIMIT_REACHED
        ? t('catalog.detail.cartLimitReached')
        : inCartQuantity > 0
          ? t('catalog.detail.inCart', { count: inCartQuantity })
          : null

  return (
    <section data-testid="add-to-cart-section" className="flex flex-col gap-2">
      <Button
        size="lg"
        data-testid="add-to-cart"
        disabled={blockReason !== null}
        aria-describedby={hint ? hintId : undefined}
        onClick={add}
        className="h-14 w-full gap-2 font-heading text-xl font-bold uppercase tracking-wide hover:bg-accent hover:text-accent-foreground"
      >
        <ShoppingBag aria-hidden className="size-5" />
        {t('catalog.detail.addToCart')}
      </Button>
      {hint ? (
        <p id={hintId} data-testid="add-to-cart-hint" className="text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </section>
  )
}

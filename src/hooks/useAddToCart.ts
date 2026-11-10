import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import {
  ADD_TO_CART_BLOCK,
  CART_TOAST_DURATION_MS,
  CART_TOAST_ID,
  DEFAULT_ADD_QTY,
  type AddToCartBlockReason,
} from '@/constants/cart'
import { buildCartLine, getLineMax, getLineQuantity } from '@/lib/cart'
import type { ProductDetail, ProductVariant } from '@/schemas/catalog'
import { useCartStore } from '@/stores/cartStore'

interface AddToCartState {
  /** Quantity of the selected variant already in the cart. */
  inCartQuantity: number
  blockReason: AddToCartBlockReason | null
  add: () => void
}

/** Add-to-cart rules for the product detail page: a fully picked, in-stock variant below its line max. */
export function useAddToCart(
  product: ProductDetail,
  variant: ProductVariant | undefined,
): AddToCartState {
  const { t } = useTranslation()
  const addItem = useCartStore((state) => state.addItem)
  const openCart = useCartStore((state) => state.open)
  const inCartQuantity = useCartStore((state) =>
    variant ? getLineQuantity(state.lines, variant.id) : 0,
  )

  const blockReason: AddToCartBlockReason | null = !variant
    ? ADD_TO_CART_BLOCK.NO_VARIANT
    : !variant.inStock || variant.stockQuantity < DEFAULT_ADD_QTY
      ? ADD_TO_CART_BLOCK.OUT_OF_STOCK
      : inCartQuantity + DEFAULT_ADD_QTY > getLineMax(variant)
        ? ADD_TO_CART_BLOCK.LIMIT_REACHED
        : null

  const add = useCallback(() => {
    if (!variant || blockReason !== null) {
      return
    }
    addItem(buildCartLine(product, variant, DEFAULT_ADD_QTY))
    toast.success(t('cart.added', { name: product.name }), {
      // Shared id: repeated adds refresh one toast; opening the cart dismisses it (see CartSheet).
      id: CART_TOAST_ID,
      duration: CART_TOAST_DURATION_MS,
      action: { label: t('cart.viewCart'), onClick: openCart },
    })
  }, [addItem, blockReason, openCart, product, t, variant])

  return { inCartQuantity, blockReason, add }
}

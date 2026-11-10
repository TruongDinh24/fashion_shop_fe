import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router'
import { toast } from 'sonner'
import { CartEmptyState } from '@/components/cart/CartEmptyState'
import { CartLineItem } from '@/components/cart/CartLineItem'
import { CartSummary } from '@/components/cart/CartSummary'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { CART_TOAST_ID } from '@/constants/cart'
import {
  selectCartIsOpen,
  selectCartItemCount,
  selectCartLines,
  useCartStore,
} from '@/stores/cartStore'

/** Cart drawer, mounted once in the main layout and opened through the cart store. */
export function CartSheet() {
  const { t } = useTranslation()
  const isOpen = useCartStore(selectCartIsOpen)
  const setOpen = useCartStore((state) => state.setOpen)
  const lines = useCartStore(selectCartLines)
  const itemCount = useCartStore(selectCartItemCount)
  const close = useCartStore((state) => state.close)
  const { pathname } = useLocation()
  const isEmpty = lines.length === 0

  // The "view cart" toast must not linger over (or re-open) the drawer.
  useEffect(() => {
    if (isOpen) {
      toast.dismiss(CART_TOAST_ID)
    }
  }, [isOpen])

  // Any route change closes the drawer (modifier-click, keyboard, back/forward), not only line links.
  useEffect(() => {
    close()
  }, [pathname, close])

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent data-testid="cart-sheet" closeLabel={t('cart.close')} className="gap-0">
        <SheetHeader className="border-b border-border pr-12">
          <SheetTitle className="font-heading text-2xl font-bold uppercase leading-none">
            {t('cart.title')}
          </SheetTitle>
          <SheetDescription data-testid="cart-item-count">
            {t('cart.itemCount', { count: itemCount })}
          </SheetDescription>
        </SheetHeader>

        {isEmpty ? (
          <CartEmptyState />
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-4">
              {lines.map((line) => (
                <CartLineItem key={line.variantId} line={line} />
              ))}
            </ul>
            <CartSummary />
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

import { ShoppingBag } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { CART_BADGE_MAX } from '@/constants/cart'
import { INK_GHOST_BUTTON_CLASSES } from '@/constants/home'
import { cn } from '@/lib/utils'
import { selectCartIsOpen, selectCartItemCount, useCartStore } from '@/stores/cartStore'

/** Header cart icon with the total quantity as a badge. */
export function CartButton() {
  const { t } = useTranslation()
  const count = useCartStore(selectCartItemCount)
  const open = useCartStore((state) => state.open)
  const isOpen = useCartStore(selectCartIsOpen)
  const badge = count > CART_BADGE_MAX ? `${CART_BADGE_MAX}+` : String(count)

  return (
    <Button
      variant="ghost"
      size="icon-lg"
      data-testid="header-cart"
      aria-label={t('cart.badgeLabel', { count })}
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      onClick={open}
      className={cn('relative', INK_GHOST_BUTTON_CLASSES)}
    >
      <ShoppingBag aria-hidden className="size-5" />
      {count > 0 ? (
        <span
          aria-hidden
          data-testid="header-cart-badge"
          className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[0.65rem] font-bold leading-none text-accent-foreground tabular-nums"
        >
          {badge}
        </span>
      ) : null}
    </Button>
  )
}

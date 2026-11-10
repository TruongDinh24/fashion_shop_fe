import { ShoppingBag } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/constants/routes'
import { useCartStore } from '@/stores/cartStore'

export function CartEmptyState() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const close = useCartStore((state) => state.close)

  const handleContinue = () => {
    close()
    void navigate(ROUTES.HOME)
  }

  return (
    <div
      data-testid="cart-empty"
      className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center"
    >
      <ShoppingBag className="size-12 text-muted-foreground" aria-hidden />
      <div className="flex flex-col gap-1">
        <p className="font-heading text-2xl font-bold uppercase">{t('cart.empty.title')}</p>
        <p className="text-sm text-muted-foreground">{t('cart.empty.description')}</p>
      </div>
      <Button size="lg" data-testid="cart-continue" onClick={handleContinue}>
        {t('cart.continueShopping')}
      </Button>
    </div>
  )
}

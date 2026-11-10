import { zodResolver } from '@hookform/resolvers/zod'
import { ShoppingBag } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import { StateMessage } from '@/components/catalog/StateMessage'
import { CheckoutErrorBanner } from '@/components/checkout/CheckoutErrorBanner'
import { CheckoutSummary } from '@/components/checkout/CheckoutSummary'
import { ShippingForm } from '@/components/checkout/ShippingForm'
import { ROUTES } from '@/constants/routes'
import { useCheckout } from '@/hooks/useCheckout'
import { checkoutFormSchema } from '@/schemas/checkout'
import { useAuthStore } from '@/stores/authStore'
import { selectCartLines, selectCartSubtotal, useCartStore } from '@/stores/cartStore'

export default function CheckoutPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const fullName = useAuthStore((state) => state.user?.fullName ?? '')
  const lines = useCartStore(selectCartLines)
  const subtotal = useCartStore(selectCartSubtotal)
  const openCart = useCartStore((state) => state.open)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(checkoutFormSchema),
    mode: 'onTouched',
    // Only the name is prefilled; the address is typed for every order (no address book yet).
    defaultValues: {
      shipping: {
        recipientName: fullName,
        phone: '',
        addressLine: '',
        ward: '',
        district: '',
        province: '',
      },
      note: '',
    },
  })
  const { submit, isPending, isPlaced, feedback } = useCheckout(setError)

  // The order went through and the route is changing: render nothing rather than the
  // (now possibly empty) cart for the frame before the detail page takes over.
  if (isPlaced) {
    return null
  }

  return (
    <section data-testid="checkout-page" className="space-y-6">
      <header className="space-y-2">
        <h1 className="font-heading text-5xl font-bold uppercase leading-none tracking-tight">
          {t('checkout.title')}
        </h1>
        <p className="text-sm text-muted-foreground">{t('checkout.subtitle')}</p>
      </header>

      {feedback ? <CheckoutErrorBanner feedback={feedback} /> : null}

      {lines.length === 0 ? (
        <StateMessage
          icon={ShoppingBag}
          testId="checkout-empty"
          title={t('checkout.empty.title')}
          description={t('checkout.empty.description')}
          actionLabel={t('checkout.empty.action')}
          onAction={() => void navigate(ROUTES.HOME)}
        />
      ) : (
        <form
          noValidate
          data-testid="checkout-form"
          onSubmit={handleSubmit(submit)}
          className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_400px]"
        >
          <ShippingForm register={register} errors={errors} />
          <CheckoutSummary
            lines={lines}
            subtotal={subtotal}
            isPending={isPending}
            onEditCart={openCart}
          />
        </form>
      )}
    </section>
  )
}

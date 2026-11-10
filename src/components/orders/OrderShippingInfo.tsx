import { useTranslation } from 'react-i18next'
import type { OrderShipping } from '@/schemas/order'

interface OrderShippingInfoProps {
  shipping: OrderShipping
  note: string | null
}

const ADDRESS_SEPARATOR = ', '

export function OrderShippingInfo({ shipping, note }: OrderShippingInfoProps) {
  const { t } = useTranslation()
  const address = [shipping.addressLine, shipping.ward, shipping.district, shipping.province].join(
    ADDRESS_SEPARATOR,
  )

  return (
    <section data-testid="order-shipping" className="space-y-3">
      <h2 className="font-heading text-xl font-bold uppercase leading-none">
        {t('orders.detail.shipping')}
      </h2>
      <div className="space-y-1 text-sm">
        <p className="font-semibold">{shipping.recipientName}</p>
        <p className="tabular-nums">{shipping.phone}</p>
        <p className="text-muted-foreground">{address}</p>
      </div>
      {note ? (
        <div className="space-y-1 text-sm">
          <p className="text-xs font-semibold uppercase tracking-wider">{t('orders.detail.note')}</p>
          <p className="whitespace-pre-line break-words text-muted-foreground">{note}</p>
        </div>
      ) : null}
    </section>
  )
}

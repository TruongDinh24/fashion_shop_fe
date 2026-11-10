import { useTranslation } from 'react-i18next'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { formatMoney } from '@/lib/formatPrice'
import type { OrderDetail } from '@/schemas/order'

type OrderTotalsProps = Pick<OrderDetail, 'subtotal' | 'shippingFee' | 'total' | 'currency'>

/** Every amount comes from the server; the shipping fee is rendered from the response. */
export function OrderTotals({ subtotal, shippingFee, total, currency }: OrderTotalsProps) {
  const { t } = useTranslation()
  const lang = useCurrentLanguage()

  return (
    <dl data-testid="order-totals" className="space-y-2 text-sm">
      <div className="flex justify-between gap-4">
        <dt className="text-muted-foreground">{t('orders.detail.subtotal')}</dt>
        <dd className="tabular-nums">{formatMoney(subtotal, currency, lang)}</dd>
      </div>
      <div className="flex justify-between gap-4">
        <dt className="text-muted-foreground">{t('orders.detail.shippingFee')}</dt>
        <dd data-testid="order-shipping-fee" className="tabular-nums">
          {shippingFee === 0 ? t('orders.detail.free') : formatMoney(shippingFee, currency, lang)}
        </dd>
      </div>
      <div className="flex items-baseline justify-between gap-4 border-t border-border pt-3">
        <dt className="text-sm font-semibold uppercase tracking-wider">
          {t('orders.detail.total')}
        </dt>
        <dd data-testid="order-total" className="text-2xl font-bold tabular-nums">
          {formatMoney(total, currency, lang)}
        </dd>
      </div>
    </dl>
  )
}

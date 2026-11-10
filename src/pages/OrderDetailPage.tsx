import { AlertCircle, ArrowLeft, CheckCircle2, Info, Loader2, PackageX } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { z } from 'zod'
import { StateMessage } from '@/components/catalog/StateMessage'
import { OrderLineList } from '@/components/orders/OrderLineList'
import { OrderShippingInfo } from '@/components/orders/OrderShippingInfo'
import { OrderStatusBadge } from '@/components/orders/OrderStatusBadge'
import { OrderStatusStepper } from '@/components/orders/OrderStatusStepper'
import { OrderTotals } from '@/components/orders/OrderTotals'
import { JUST_PLACED_STATE_KEY } from '@/constants/order'
import { ORDER_CODE_ROUTE_PARAM, ROUTES } from '@/constants/routes'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { isValidOrderCode, useMyOrder } from '@/hooks/useMyOrder'
import { formatDateTime } from '@/lib/formatDate'
import { isOrderNotFound } from '@/lib/orderErrors'

const justPlacedStateSchema = z.object({ [JUST_PLACED_STATE_KEY]: z.literal(true) })

function BackLink() {
  const { t } = useTranslation()
  return (
    <Link
      to={ROUTES.ORDERS}
      data-testid="order-back"
      className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
    >
      <ArrowLeft aria-hidden className="size-4" />
      {t('orders.detail.back')}
    </Link>
  )
}

export default function OrderDetailPage() {
  const { t } = useTranslation()
  const lang = useCurrentLanguage()
  const navigate = useNavigate()
  const location = useLocation()
  const code = useParams()[ORDER_CODE_ROUTE_PARAM] ?? ''
  const { data: order, error, isPending, refetch } = useMyOrder(code)
  const justPlaced = justPlacedStateSchema.safeParse(location.state).success

  if (!isValidOrderCode(code) || isOrderNotFound(error)) {
    return (
      <section className="space-y-4">
        <BackLink />
        <StateMessage
          icon={PackageX}
          testId="order-not-found"
          title={t('orders.notFound.title')}
          description={t('orders.notFound.description')}
          actionLabel={t('orders.notFound.action')}
          onAction={() => void navigate(ROUTES.ORDERS)}
        />
      </section>
    )
  }
  if (error) {
    return (
      <StateMessage
        icon={AlertCircle}
        testId="order-error"
        title={t('orders.error.title')}
        description={t('orders.error.description')}
        actionLabel={t('orders.error.retry')}
        onAction={() => void refetch()}
      />
    )
  }
  if (isPending) {
    return (
      <div role="status" data-testid="order-loading" className="flex items-center gap-2 py-16">
        <Loader2 aria-hidden className="size-5 animate-spin" />
        {t('orders.detail.loading')}
      </div>
    )
  }

  return (
    <article data-testid="order-detail" className="space-y-6">
      <BackLink />
      {justPlaced ? (
        <div
          role="status"
          data-testid="order-placed-banner"
          className="flex gap-3 border-2 border-accent bg-accent/10 p-4"
        >
          <CheckCircle2 aria-hidden className="mt-0.5 size-6 shrink-0 text-accent" />
          <div className="space-y-1">
            <p className="font-heading text-2xl font-bold uppercase leading-none">
              {t('orders.detail.successTitle')}
            </p>
            <p className="text-sm">{t('orders.detail.successDescription')}</p>
          </div>
        </div>
      ) : null}

      <header className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <h1 className="font-heading text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl">
            {t('orders.detail.title', { code: order.code })}
          </h1>
          <p className="text-sm text-muted-foreground">
            {t('orders.detail.placedAt', { date: formatDateTime(order.createdAt, lang) })}
          </p>
        </div>
        <OrderStatusBadge status={order.status} />
      </header>

      <OrderStatusStepper status={order.status} cancelledAt={order.cancelledAt} />

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <section className="space-y-2">
          <h2 className="font-heading text-xl font-bold uppercase leading-none">
            {t('orders.detail.items')}
          </h2>
          <OrderLineList items={order.items} currency={order.currency} />
        </section>
        <div className="space-y-6 border-2 border-foreground p-4 sm:p-5">
          <OrderTotals
            subtotal={order.subtotal}
            shippingFee={order.shippingFee}
            total={order.total}
            currency={order.currency}
          />
          <OrderShippingInfo shipping={order.shipping} note={order.note} />
          <p data-testid="order-cancel-hint" className="flex gap-2 text-xs text-muted-foreground">
            <Info aria-hidden className="size-4 shrink-0" />
            {t('orders.detail.cancelHint')}
          </p>
        </div>
      </div>
    </article>
  )
}

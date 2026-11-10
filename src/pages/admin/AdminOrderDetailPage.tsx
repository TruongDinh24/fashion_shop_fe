import { ArrowLeft, Loader2, PackageX } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate, useParams } from 'react-router'
import { AdminErrorState } from '@/components/admin/AdminErrorState'
import { AdminOrderInfo } from '@/components/admin/orders/AdminOrderInfo'
import { AdminOrderStatusActions } from '@/components/admin/orders/AdminOrderStatusActions'
import { StateMessage } from '@/components/catalog/StateMessage'
import { OrderLineList } from '@/components/orders/OrderLineList'
import { OrderShippingInfo } from '@/components/orders/OrderShippingInfo'
import { OrderStatusBadge } from '@/components/orders/OrderStatusBadge'
import { OrderStatusStepper } from '@/components/orders/OrderStatusStepper'
import { OrderTotals } from '@/components/orders/OrderTotals'
import { ADMIN_ROUTES, ORDER_CODE_ROUTE_PARAM } from '@/constants/routes'
import { useAdminOrder } from '@/hooks/admin/useAdminOrders'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { isValidOrderCode } from '@/hooks/useMyOrder'
import { isOrderNotFound } from '@/lib/orderErrors'

function BackLink() {
  const { t } = useTranslation()
  return (
    <Link
      to={ADMIN_ROUTES.ORDERS}
      data-testid="admin-order-back"
      className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
    >
      <ArrowLeft aria-hidden className="size-4" />
      {t('admin.orders.detail.back')}
    </Link>
  )
}

export default function AdminOrderDetailPage() {
  const { t } = useTranslation()
  const language = useCurrentLanguage()
  const navigate = useNavigate()
  const code = useParams()[ORDER_CODE_ROUTE_PARAM] ?? ''
  const { data: order, error, isPending, refetch } = useAdminOrder(code)

  if (!isValidOrderCode(code) || isOrderNotFound(error)) {
    return (
      <section className="space-y-4">
        <BackLink />
        <StateMessage
          icon={PackageX}
          testId="admin-order-not-found"
          title={t('admin.orders.notFound.title')}
          description={t('admin.orders.notFound.description')}
          actionLabel={t('admin.orders.notFound.action')}
          onAction={() => void navigate(ADMIN_ROUTES.ORDERS)}
        />
      </section>
    )
  }
  // A failed background refetch keeps showing the order already on screen.
  if (error && !order) {
    return (
      <section className="space-y-4">
        <BackLink />
        <AdminErrorState
          error={error}
          title={t('admin.orders.detail.error')}
          onRetry={() => void refetch()}
          testId="admin-order-error"
        />
      </section>
    )
  }
  if (isPending) {
    return (
      <div role="status" data-testid="admin-order-loading" className="flex items-center gap-2 py-16">
        <Loader2 aria-hidden className="size-5 animate-spin" />
        {t('admin.common.loading')}
      </div>
    )
  }

  return (
    <article data-testid="admin-order-detail" className="space-y-6">
      <BackLink />
      <header className="flex flex-wrap items-end justify-between gap-3 border-b-4 border-accent pb-3">
        <h1 className="font-heading text-3xl font-bold uppercase leading-none tracking-tight sm:text-4xl">
          {t('admin.orders.detail.title', { code: order.code })}
        </h1>
        <OrderStatusBadge status={order.status} />
      </header>

      <OrderStatusStepper status={order.status} cancelledAt={order.cancelledAt} />

      <AdminOrderStatusActions order={order} onStale={() => void refetch()} />

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <section className="space-y-2">
          <h2 className="font-heading text-xl font-bold uppercase leading-none">
            {t('admin.orders.detail.items', { count: order.itemCount })}
          </h2>
          <OrderLineList items={order.items} currency={order.currency} />
          <div className="border-t-2 border-foreground pt-4">
            <OrderTotals
              subtotal={order.subtotal}
              shippingFee={order.shippingFee}
              total={order.total}
              currency={order.currency}
            />
          </div>
        </section>
        <aside className="space-y-6 rounded-lg border border-border bg-card p-4 sm:p-5">
          <OrderShippingInfo shipping={order.shipping} note={order.note} />
          <AdminOrderInfo order={order} language={language} />
        </aside>
      </div>
    </article>
  )
}

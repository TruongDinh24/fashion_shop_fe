import { useTranslation } from 'react-i18next'
import { formatDateTime } from '@/lib/formatDate'
import type { AdminOrderDetail } from '@/schemas/admin/order'

interface AdminOrderInfoProps {
  order: AdminOrderDetail
}

interface InfoRowProps {
  label: string
  value: string
  testId: string
}

function InfoRow({ label, value, testId }: InfoRowProps) {
  return (
    <div className="flex flex-wrap justify-between gap-x-3 gap-y-0.5">
      <dt className="text-muted-foreground">{label}</dt>
      <dd data-testid={testId} className="min-w-0 break-words font-medium">
        {value}
      </dd>
    </div>
  )
}

/** Customer account and timestamps. The server keeps no status history, only these times. */
export function AdminOrderInfo({ order }: AdminOrderInfoProps) {
  const { t } = useTranslation()

  return (
    <div className="space-y-6">
      <section data-testid="admin-order-customer" className="space-y-3">
        <h2 className="font-heading text-xl font-bold uppercase leading-none">
          {t('admin.orders.detail.customer')}
        </h2>
        <dl className="space-y-1 text-sm">
          <InfoRow
            label={t('admin.orders.detail.customerName')}
            value={order.customer.fullName}
            testId="admin-order-customer-name"
          />
          <InfoRow
            label={t('admin.orders.detail.customerEmail')}
            value={order.customer.email}
            testId="admin-order-customer-email"
          />
        </dl>
      </section>
      <section data-testid="admin-order-timestamps" className="space-y-3">
        <h2 className="font-heading text-xl font-bold uppercase leading-none">
          {t('admin.orders.detail.timeline')}
        </h2>
        <dl className="space-y-1 text-sm">
          <InfoRow
            label={t('admin.orders.detail.createdAt')}
            value={formatDateTime(order.createdAt)}
            testId="admin-order-created-at"
          />
          <InfoRow
            label={t('admin.orders.detail.updatedAt')}
            value={formatDateTime(order.updatedAt)}
            testId="admin-order-updated-at"
          />
          {order.cancelledAt ? (
            <InfoRow
              label={t('admin.orders.detail.cancelledAt')}
              value={formatDateTime(order.cancelledAt)}
              testId="admin-order-cancelled-at"
            />
          ) : null}
        </dl>
      </section>
    </div>
  )
}

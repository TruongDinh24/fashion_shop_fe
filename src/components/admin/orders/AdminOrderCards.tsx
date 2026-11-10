import { ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { OrderStatusBadge } from '@/components/orders/OrderStatusBadge'
import { META_SEPARATOR } from '@/constants/order'
import { adminOrderDetailPath } from '@/constants/routes'
import { formatDateTime } from '@/lib/formatDate'
import { formatMoney } from '@/lib/formatPrice'
import type { AdminOrderListViewProps } from './AdminOrderTable'

/** Mobile layout (below md): one tappable card per order instead of a wide table. */
export function AdminOrderCards({ items, language }: AdminOrderListViewProps) {
  const { t } = useTranslation()

  return (
    <ul data-testid="admin-order-cards" className="flex flex-col gap-3">
      {items.map((order) => (
        <li key={order.code}>
          <Link
            to={adminOrderDetailPath(order.code)}
            data-testid={`admin-order-card-${order.code}`}
            className="flex items-center gap-3 rounded-lg border border-border bg-card p-3 transition-colors hover:border-foreground"
          >
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-heading text-base font-bold tracking-wide">{order.code}</span>
                <OrderStatusBadge status={order.status} />
              </div>
              <p className="truncate text-sm font-medium">
                {order.recipientName}
                {META_SEPARATOR}
                <span className="tabular-nums">{order.phone}</span>
              </p>
              <p className="truncate text-xs text-muted-foreground">{order.customer.email}</p>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                <span>{formatDateTime(order.createdAt, language)}</span>
                <span>
                  {t('orders.list.itemCount', { count: order.itemCount })}
                  {META_SEPARATOR}
                  <span className="text-sm font-semibold text-foreground tabular-nums">
                    {formatMoney(order.total, order.currency, language)}
                  </span>
                </span>
              </div>
            </div>
            <ChevronRight aria-hidden className="size-4 shrink-0 text-muted-foreground" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

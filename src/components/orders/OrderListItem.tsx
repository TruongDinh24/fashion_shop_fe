import { ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { ProductImage } from '@/components/catalog/ProductImage'
import { OrderStatusBadge } from '@/components/orders/OrderStatusBadge'
import { CART_THUMB_ASPECT } from '@/constants/cart'
import { orderDetailPath } from '@/constants/routes'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { formatDateTime } from '@/lib/formatDate'
import { formatMoney } from '@/lib/formatPrice'
import { cn } from '@/lib/utils'
import type { OrderListItem as OrderListItemData } from '@/schemas/order'

interface OrderListItemProps {
  order: OrderListItemData
}

export function OrderListItem({ order }: OrderListItemProps) {
  const { t } = useTranslation()
  const lang = useCurrentLanguage()

  return (
    <li>
      <Link
        to={orderDetailPath(order.code)}
        aria-label={t('orders.list.view', { code: order.code })}
        data-testid="order-list-item"
        className="flex items-center gap-3 border-2 border-border p-3 transition-colors hover:border-foreground sm:gap-4 sm:p-4"
      >
        <div className={cn('w-14 shrink-0 overflow-hidden rounded-md bg-muted sm:w-16', CART_THUMB_ASPECT)}>
          <ProductImage src={order.thumbnail} alt={order.code} />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-heading text-lg font-bold uppercase leading-none tracking-wide">
              {order.code}
            </span>
            <OrderStatusBadge status={order.status} />
          </div>
          <p className="text-xs text-muted-foreground">
            {t('orders.list.placedAt', { date: formatDateTime(order.createdAt, lang) })}
          </p>
          <p className="text-xs text-muted-foreground">
            {t('orders.list.itemCount', { count: order.itemCount })}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
            {t('orders.list.total')}
          </span>
          <span className="font-bold tabular-nums">
            {formatMoney(order.total, order.currency, lang)}
          </span>
        </div>
        <ChevronRight aria-hidden className="hidden size-5 shrink-0 sm:block" />
      </Link>
    </li>
  )
}

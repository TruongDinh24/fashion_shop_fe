import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { OrderStatusBadge } from '@/components/orders/OrderStatusBadge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import type { Language } from '@/constants/i18n'
import { adminOrderDetailPath } from '@/constants/routes'
import { formatDateTime } from '@/lib/formatDate'
import { formatMoney } from '@/lib/formatPrice'
import type { AdminOrderListItem } from '@/schemas/admin/order'

export interface AdminOrderListViewProps {
  items: readonly AdminOrderListItem[]
  language: Language
}

/** Desktop layout (md and up). Below md the card list is shown instead. */
export function AdminOrderTable({ items, language }: AdminOrderListViewProps) {
  const { t } = useTranslation()

  return (
    <Table data-testid="admin-order-table">
      <TableHeader>
        <TableRow>
          <TableHead>{t('admin.orders.list.columns.code')}</TableHead>
          <TableHead>{t('admin.orders.list.columns.customer')}</TableHead>
          <TableHead>{t('admin.orders.list.columns.status')}</TableHead>
          <TableHead className="text-right">{t('admin.orders.list.columns.items')}</TableHead>
          <TableHead className="text-right">{t('admin.orders.list.columns.total')}</TableHead>
          <TableHead>{t('admin.orders.list.columns.createdAt')}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((order) => (
          <TableRow key={order.code} data-testid={`admin-order-row-${order.code}`}>
            <TableCell>
              <Link
                to={adminOrderDetailPath(order.code)}
                data-testid="admin-order-link"
                className="font-heading text-base font-bold tracking-wide hover:underline"
              >
                {order.code}
              </Link>
            </TableCell>
            <TableCell className="max-w-64">
              <p className="truncate font-medium">{order.recipientName}</p>
              <p className="truncate text-xs text-muted-foreground tabular-nums">{order.phone}</p>
              <p className="truncate text-xs text-muted-foreground">{order.customer.email}</p>
            </TableCell>
            <TableCell>
              <OrderStatusBadge status={order.status} />
            </TableCell>
            <TableCell className="text-right tabular-nums">{order.itemCount}</TableCell>
            <TableCell className="text-right font-semibold tabular-nums">
              {formatMoney(order.total, order.currency, language)}
            </TableCell>
            <TableCell className="whitespace-nowrap text-muted-foreground">
              {formatDateTime(order.createdAt, language)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

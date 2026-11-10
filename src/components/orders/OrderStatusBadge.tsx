import { useTranslation } from 'react-i18next'
import { Badge } from '@/components/ui/badge'
import {
  ORDER_STATUS_BADGE_CLASS,
  ORDER_STATUS_LABEL_KEYS,
  type OrderStatus,
} from '@/constants/order'
import { cn } from '@/lib/utils'

interface OrderStatusBadgeProps {
  status: OrderStatus
  className?: string
}

export function OrderStatusBadge({ status, className }: OrderStatusBadgeProps) {
  const { t } = useTranslation()

  return (
    <Badge
      variant="outline"
      data-testid={`order-status-${status}`}
      className={cn(
        'h-6 rounded-none px-2 font-semibold uppercase tracking-wider',
        ORDER_STATUS_BADGE_CLASS[status],
        className,
      )}
    >
      {t(ORDER_STATUS_LABEL_KEYS[status])}
    </Badge>
  )
}

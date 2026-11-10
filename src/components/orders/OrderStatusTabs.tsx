import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { ORDER_STATUS_LABEL_KEYS, ORDER_STATUSES, type OrderStatus } from '@/constants/order'
import { cn } from '@/lib/utils'

interface OrderStatusTabsProps {
  value: OrderStatus | null
  onChange: (status: OrderStatus | null) => void
}

const ALL_TAB_ID = 'all'

/** Status filter; `null` means every status. Scrolls sideways on narrow screens. */
export function OrderStatusTabs({ value, onChange }: OrderStatusTabsProps) {
  const { t } = useTranslation()
  const tabs: readonly { id: string; status: OrderStatus | null; label: string }[] = [
    { id: ALL_TAB_ID, status: null, label: t('orders.tabs.all') },
    ...ORDER_STATUSES.map((status) => ({
      id: status,
      status,
      label: t(ORDER_STATUS_LABEL_KEYS[status]),
    })),
  ]

  return (
    <div
      role="group"
      aria-label={t('orders.tabs.label')}
      data-testid="order-status-tabs"
      className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0"
    >
      {tabs.map((tab) => {
        const active = tab.status === value
        return (
          <Button
            key={tab.id}
            type="button"
            size="sm"
            variant={active ? 'default' : 'ghost'}
            aria-pressed={active}
            data-testid={`order-tab-${tab.id}`}
            onClick={() => onChange(tab.status)}
            className={cn('shrink-0 font-semibold uppercase tracking-wider', !active && 'text-muted-foreground')}
          >
            {tab.label}
          </Button>
        )
      })}
    </div>
  )
}

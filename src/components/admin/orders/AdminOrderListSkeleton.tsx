import { useTranslation } from 'react-i18next'
import { ADMIN_ORDER_SKELETON_ROWS } from '@/constants/adminOrders'

const SKELETON_ROW_KEYS = Array.from({ length: ADMIN_ORDER_SKELETON_ROWS }, (_, index) => index)

export function AdminOrderListSkeleton() {
  const { t } = useTranslation()

  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={t('admin.common.loading')}
      data-testid="admin-order-skeleton"
      className="flex flex-col gap-3"
    >
      {SKELETON_ROW_KEYS.map((key) => (
        <div key={key} className="flex items-center gap-3 rounded-lg border border-border p-3">
          <div className="flex flex-1 flex-col gap-2">
            <div className="h-4 w-1/3 animate-pulse rounded bg-muted" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-muted" />
          </div>
          <div className="h-5 w-20 animate-pulse rounded bg-muted" />
        </div>
      ))}
    </div>
  )
}

import { RotateCw, TriangleAlert } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { getAdminErrorKey } from '@/lib/adminErrors'

interface AdminOrderRefreshErrorProps {
  error: Error
  onRetry: () => void
}

/** Compact notice for a failed background refetch while the last loaded rows stay visible. */
export function AdminOrderRefreshError({ error, onRetry }: AdminOrderRefreshErrorProps) {
  const { t } = useTranslation()

  return (
    <div
      role="alert"
      data-testid="admin-order-refresh-error"
      className="flex flex-wrap items-center gap-3 rounded-md border border-destructive bg-destructive/10 px-3 py-2 text-sm"
    >
      <TriangleAlert aria-hidden className="size-4 shrink-0 text-destructive" />
      <p className="min-w-0 flex-1">
        {t('admin.orders.list.refreshFailed')} {t(getAdminErrorKey(error))}
      </p>
      <Button variant="outline" size="sm" data-testid="admin-order-refresh-retry" onClick={onRetry}>
        <RotateCw aria-hidden />
        {t('admin.common.retry')}
      </Button>
    </div>
  )
}

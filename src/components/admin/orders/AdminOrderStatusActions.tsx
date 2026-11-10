import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { ADMIN_ORDER_ACTION_LABEL_KEYS, STATUS_LIST_SEPARATOR } from '@/constants/adminOrders'
import {
  nextOrderStatuses,
  ORDER_STATUS,
  ORDER_STATUS_LABEL_KEYS,
  type OrderStatus,
} from '@/constants/order'
import { ADMIN_QUERY_KEYS } from '@/constants/query'
import { useInvalidateAdmin } from '@/hooks/admin/useInvalidateAdmin'
import { useUpdateAdminOrderStatus } from '@/hooks/admin/useUpdateAdminOrderStatus'
import { getAdminErrorKey } from '@/lib/adminErrors'
import {
  getOrderTransitionContext,
  isAdminOrderMissing,
  isOrderTransitionConflict,
} from '@/lib/adminOrderErrors'
import type { AdminOrderDetail } from '@/schemas/admin/order'
import { AdminOrderStatusDialog } from './AdminOrderStatusDialog'

interface AdminOrderStatusActionsProps {
  order: AdminOrderDetail
  /** Reloads the order after a 409/404 (another admin changed or removed it). */
  onStale: () => void
}

/** Buttons for the allowed next statuses only; every move is confirmed first. */
export function AdminOrderStatusActions({ order, onStale }: AdminOrderStatusActionsProps) {
  const { t } = useTranslation()
  const updateStatus = useUpdateAdminOrderStatus()
  const invalidate = useInvalidateAdmin()
  const [target, setTarget] = useState<OrderStatus | null>(null)
  const nextStatuses = nextOrderStatuses(order.status)

  function statusLabel(status: OrderStatus): string {
    return t(ORDER_STATUS_LABEL_KEYS[status])
  }

  /** The order changed or vanished under us: reload it and every list that shows it. */
  function reloadStale() {
    onStale()
    void invalidate(ADMIN_QUERY_KEYS.orders.lists)
  }

  /** `allowed` from the 409 context; no description when the context is missing or malformed. */
  function conflictDescription(error: Error): string | undefined {
    const context = getOrderTransitionContext(error)
    if (context === null) {
      return undefined
    }
    return context.allowed.length > 0
      ? t('admin.orders.status.conflictAllowed', {
          allowed: context.allowed.map(statusLabel).join(STATUS_LIST_SEPARATOR),
        })
      : t('admin.orders.status.conflictNone')
  }

  function handleError(error: Error) {
    if (isOrderTransitionConflict(error)) {
      toast.error(t('admin.orders.status.conflict'), { description: conflictDescription(error) })
      reloadStale()
      return
    }
    toast.error(t(getAdminErrorKey(error)))
    if (isAdminOrderMissing(error)) {
      reloadStale()
    }
  }

  function handleConfirm(status: OrderStatus) {
    updateStatus.mutate(
      { code: order.code, status },
      {
        onSuccess: (updated) => {
          toast.success(
            t('admin.orders.status.success', { code: updated.code, status: statusLabel(updated.status) }),
          )
        },
        onError: handleError,
        onSettled: () => setTarget(null),
      },
    )
  }

  return (
    <section data-testid="admin-order-status-actions" className="space-y-3">
      <h2 className="font-heading text-xl font-bold uppercase leading-none">
        {t('admin.orders.status.title')}
      </h2>
      {nextStatuses.length === 0 ? (
        <p data-testid="admin-order-status-final" className="text-sm text-muted-foreground">
          {t('admin.orders.status.final')}
        </p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {nextStatuses.map((status) => (
            <Button
              key={status}
              size="lg"
              variant={status === ORDER_STATUS.CANCELLED ? 'destructive' : 'default'}
              data-testid={`admin-order-action-${status}`}
              disabled={updateStatus.isPending}
              onClick={() => setTarget(status)}
              className="h-10 px-4"
            >
              {t(ADMIN_ORDER_ACTION_LABEL_KEYS[status])}
            </Button>
          ))}
        </div>
      )}
      <AdminOrderStatusDialog
        code={order.code}
        from={order.status}
        target={target}
        isPending={updateStatus.isPending}
        onConfirm={handleConfirm}
        onClose={() => setTarget(null)}
      />
    </section>
  )
}

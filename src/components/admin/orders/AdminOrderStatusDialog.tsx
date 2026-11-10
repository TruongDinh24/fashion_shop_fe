import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import {
  ADMIN_ORDER_ACTION_LABEL_KEYS,
  ADMIN_ORDER_CONFIRM_WARNING_KEYS,
} from '@/constants/adminOrders'
import { ORDER_STATUS, ORDER_STATUS_LABEL_KEYS, type OrderStatus } from '@/constants/order'

interface ShownMove {
  target: OrderStatus
  from: OrderStatus
}

interface AdminOrderStatusDialogProps {
  code: string
  from: OrderStatus
  /** The dialog is open while a target status is set. */
  target: OrderStatus | null
  isPending: boolean
  onConfirm: (target: OrderStatus) => void
  onClose: () => void
}

export function AdminOrderStatusDialog({
  code,
  from,
  target,
  isPending,
  onConfirm,
  onClose,
}: AdminOrderStatusDialogProps) {
  const { t } = useTranslation()
  // Keeps the last move on screen while the dialog animates closed (target is already null then,
  // and `from` may already be the new status). Not updated mid-request for the same reason.
  const [shown, setShown] = useState<ShownMove | null>(null)
  if (target !== null && !isPending && (target !== shown?.target || from !== shown?.from)) {
    setShown({ target, from })
  }
  const warningKey = shown ? ADMIN_ORDER_CONFIRM_WARNING_KEYS[shown.target] : null
  const isCancel = shown?.target === ORDER_STATUS.CANCELLED

  return (
    <AlertDialog
      open={target !== null}
      onOpenChange={(open) => {
        if (!open && !isPending) {
          onClose()
        }
      }}
    >
      <AlertDialogContent data-testid="admin-order-status-dialog">
        <AlertDialogHeader>
          <AlertDialogTitle>
            {shown ? t(ADMIN_ORDER_ACTION_LABEL_KEYS[shown.target]) : null}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {shown
              ? t('admin.orders.confirm.description', {
                  code,
                  from: t(ORDER_STATUS_LABEL_KEYS[shown.from]),
                  to: t(ORDER_STATUS_LABEL_KEYS[shown.target]),
                })
              : null}
          </AlertDialogDescription>
          {warningKey ? (
            <p
              data-testid="admin-order-status-warning"
              className={isCancel ? 'text-sm font-semibold text-destructive' : 'text-sm font-semibold'}
            >
              {t(warningKey)}
            </p>
          ) : null}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending} data-testid="admin-order-status-dismiss">
            {t('admin.orders.confirm.dismiss')}
          </AlertDialogCancel>
          <AlertDialogAction
            variant={isCancel ? 'destructive' : 'default'}
            disabled={isPending}
            data-testid="admin-order-status-confirm"
            onClick={() => {
              // A plain button (not a Close part): the dialog stays open, showing "Updating...",
              // until the caller clears `target` when the request settles.
              if (target && !isPending) {
                onConfirm(target)
              }
            }}
          >
            {isPending ? t('admin.orders.confirm.updating') : t('admin.orders.confirm.confirm')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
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
  ADMIN_RESTORE_LABEL_KEYS,
  ADMIN_RESTORE_STATUSES,
  type AdminRestoreStatus,
} from '@/constants/adminProductList'
import { useUpdateAdminProduct } from '@/hooks/admin/useAdminProductMutations'
import { getAdminErrorKey } from '@/lib/adminErrors'
import type { AdminProductListItem } from '@/schemas/admin/product'

interface RestoreProductDialogProps {
  /** The dialog is open while a product is set. */
  product: AdminProductListItem | null
  onClose: () => void
}

export function RestoreProductDialog({ product, onClose }: RestoreProductDialogProps) {
  const { t } = useTranslation()
  const update = useUpdateAdminProduct()

  function handleRestore(status: AdminRestoreStatus) {
    if (!product) {
      return
    }
    update.mutate(
      { id: product.id, payload: { status } },
      {
        onSuccess: () => {
          toast.success(t('admin.products.list.restore.success', { name: product.name }))
          onClose()
        },
        onError: (error) => toast.error(t(getAdminErrorKey(error))),
      },
    )
  }

  return (
    <AlertDialog
      open={product !== null}
      onOpenChange={(open) => {
        if (!open && !update.isPending) {
          onClose()
        }
      }}
    >
      <AlertDialogContent data-testid="admin-restore-dialog">
        <AlertDialogHeader>
          <AlertDialogTitle>{t('admin.products.list.restore.title')}</AlertDialogTitle>
          <AlertDialogDescription>
            {t('admin.products.list.restore.description', { name: product?.name ?? '' })}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={update.isPending}>
            {t('admin.common.cancel')}
          </AlertDialogCancel>
          {ADMIN_RESTORE_STATUSES.map((status) => (
            <AlertDialogAction
              key={status}
              variant={status === 'active' ? 'default' : 'outline'}
              disabled={update.isPending}
              data-testid={`admin-restore-${status}`}
              onClick={() => handleRestore(status)}
            >
              {t(ADMIN_RESTORE_LABEL_KEYS[status])}
            </AlertDialogAction>
          ))}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

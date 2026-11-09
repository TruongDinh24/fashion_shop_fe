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
import { useArchiveAdminProduct } from '@/hooks/admin/useAdminProductMutations'
import { getAdminErrorKey } from '@/lib/adminErrors'
import type { AdminProductListItem } from '@/schemas/admin/product'

interface ArchiveProductDialogProps {
  /** The dialog is open while a product is set. */
  product: AdminProductListItem | null
  onClose: () => void
}

export function ArchiveProductDialog({ product, onClose }: ArchiveProductDialogProps) {
  const { t } = useTranslation()
  const archive = useArchiveAdminProduct()

  function handleConfirm() {
    if (!product) {
      return
    }
    archive.mutate(product.id, {
      onSuccess: () => {
        toast.success(t('admin.products.list.archive.success', { name: product.name }))
        onClose()
      },
      onError: (error) => toast.error(t(getAdminErrorKey(error))),
    })
  }

  return (
    <AlertDialog
      open={product !== null}
      onOpenChange={(open) => {
        if (!open && !archive.isPending) {
          onClose()
        }
      }}
    >
      <AlertDialogContent data-testid="admin-archive-dialog">
        <AlertDialogHeader>
          <AlertDialogTitle>{t('admin.products.list.archive.title')}</AlertDialogTitle>
          <AlertDialogDescription>
            {t('admin.products.list.archive.description', { name: product?.name ?? '' })}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={archive.isPending}>
            {t('admin.common.cancel')}
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={archive.isPending}
            data-testid="admin-archive-confirm"
            onClick={handleConfirm}
          >
            {archive.isPending
              ? t('admin.products.list.archive.archiving')
              : t('admin.products.list.archive.confirm')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

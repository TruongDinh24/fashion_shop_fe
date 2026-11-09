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

interface RemoveVariantDialogProps {
  /** SKU of the saved variant about to be removed; null keeps the dialog closed. */
  sku: string | null
  onConfirm: () => void
  onCancel: () => void
}

export function RemoveVariantDialog({ sku, onConfirm, onCancel }: RemoveVariantDialogProps) {
  const { t } = useTranslation()

  return (
    <AlertDialog open={sku !== null} onOpenChange={(open) => (open ? undefined : onCancel())}>
      <AlertDialogContent data-testid="product-form-remove-variant-dialog">
        <AlertDialogHeader>
          <AlertDialogTitle>{t('admin.products.form.variants.removeConfirmTitle')}</AlertDialogTitle>
          <AlertDialogDescription>
            {t('admin.products.form.variants.removeConfirmBody', { sku: sku ?? '' })}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t('admin.common.cancel')}</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            data-testid="product-form-remove-variant-confirm"
            onClick={onConfirm}
          >
            {t('admin.products.form.variants.removeConfirmAction')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

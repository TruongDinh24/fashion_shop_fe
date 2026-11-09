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
  /** Name ("Đen / 42") of the saved variant about to be removed; null keeps the dialog closed. */
  label: string | null
  onConfirm: () => void
  onCancel: () => void
}

export function RemoveVariantDialog({ label, onConfirm, onCancel }: RemoveVariantDialogProps) {
  const { t } = useTranslation()

  return (
    <AlertDialog open={label !== null} onOpenChange={(open) => (open ? undefined : onCancel())}>
      <AlertDialogContent data-testid="product-form-remove-variant-dialog">
        <AlertDialogHeader>
          <AlertDialogTitle>{t('admin.products.form.variants.removeConfirmTitle')}</AlertDialogTitle>
          <AlertDialogDescription>
            {t('admin.products.form.variants.removeConfirmBody', { variant: label ?? '' })}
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

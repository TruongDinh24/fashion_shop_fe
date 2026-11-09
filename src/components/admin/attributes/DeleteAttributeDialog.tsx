import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SaveErrorBanner } from '@/components/admin/attributes/SaveErrorBanner'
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
import { getUsageBlockers } from '@/lib/attributeErrors'

interface DeleteAttributeDialogProps {
  title: string
  description: string
  testId: string
  /** Throws on failure: the dialog stays open and shows the error. Resolving closes the dialog. */
  onConfirm: () => Promise<void>
  onClose: () => void
}

export function DeleteAttributeDialog({
  title,
  description,
  testId,
  onConfirm,
  onClose,
}: DeleteAttributeDialogProps) {
  const { t } = useTranslation()
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const blockers = getUsageBlockers(error)

  async function confirm(): Promise<void> {
    setIsDeleting(true)
    setError(null)
    try {
      await onConfirm()
      onClose()
    } catch (failure: unknown) {
      setError(failure instanceof Error ? failure : new Error(t('admin.errors.generic')))
      setIsDeleting(false)
    }
  }

  return (
    <AlertDialog
      open
      onOpenChange={(open) => {
        if (!open && !isDeleting) {
          onClose()
        }
      }}
    >
      <AlertDialogContent data-testid={testId}>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        {error ? <SaveErrorBanner error={error} testId={`${testId}-error`} /> : null}
        {blockers.length > 0 ? (
          <ul data-testid={`${testId}-blockers`} className="space-y-1 text-sm">
            {blockers.map((blocker) => (
              <li key={blocker.path} className="flex justify-between gap-4">
                <span className="text-muted-foreground">
                  {blocker.labelKey ? t(blocker.labelKey) : blocker.path}
                </span>
                <span className="font-medium">{blocker.count}</span>
              </li>
            ))}
          </ul>
        ) : null}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>{t('admin.common.cancel')}</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={isDeleting}
            onClick={confirm}
            data-testid={`${testId}-confirm`}
          >
            {isDeleting ? t('admin.common.deleting') : t('admin.common.delete')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

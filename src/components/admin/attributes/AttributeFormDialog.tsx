import type { ReactNode } from 'react'
import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  useForm,
  type DefaultValues,
  type FieldPath,
  type FieldValues,
  type UseFormReturn,
} from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import type { z } from 'zod'
import type { ApiErrorCode } from '@/constants/api'
import { SaveErrorBanner } from '@/components/admin/attributes/SaveErrorBanner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { getAdminErrorKey } from '@/lib/adminErrors'
import { applySaveErrorToForm } from '@/lib/attributeErrors'

export type FieldByCode<TValues extends FieldValues> = Readonly<
  Partial<Record<ApiErrorCode, FieldPath<TValues>>>
>

interface AttributeFormDialogProps<TValues extends FieldValues> {
  title: string
  testId: string
  schema: z.ZodType<TValues, TValues>
  defaultValues: DefaultValues<TValues>
  /** Throws on failure: the dialog stays open and shows the error. Resolving closes the dialog. */
  onSubmit: (values: TValues) => Promise<void>
  onClose: () => void
  renderFields: (form: UseFormReturn<TValues>) => ReactNode
  fieldByCode: FieldByCode<TValues>
}

export function AttributeFormDialog<TValues extends FieldValues>({
  title,
  testId,
  schema,
  defaultValues,
  onSubmit,
  onClose,
  renderFields,
  fieldByCode,
}: AttributeFormDialogProps<TValues>) {
  const { t } = useTranslation()
  const [saveError, setSaveError] = useState<Error | null>(null)
  const form = useForm<TValues>({ resolver: zodResolver(schema), defaultValues })
  const { isSubmitting } = form.formState

  const submit = form.handleSubmit(async (values) => {
    setSaveError(null)
    try {
      await onSubmit(values)
      onClose()
    } catch (error: unknown) {
      const failure = error instanceof Error ? error : new Error(t('admin.errors.generic'))
      setSaveError(failure)
      applySaveErrorToForm(
        failure,
        form.setError,
        fieldByCode,
        (detail) => detail.message,
        t(getAdminErrorKey(failure)),
        form.getValues(),
      )
    }
  })

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !isSubmitting) {
          onClose()
        }
      }}
    >
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-lg" data-testid={testId}>
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl font-bold uppercase">{title}</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} noValidate className="space-y-4">
          {renderFields(form)}
          {saveError ? (
            <SaveErrorBanner error={saveError} testId={`${testId}-error`} />
          ) : null}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              {t('admin.common.cancel')}
            </Button>
            <Button type="submit" disabled={isSubmitting} data-testid={`${testId}-submit`}>
              {isSubmitting ? t('admin.common.saving') : t('admin.common.save')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

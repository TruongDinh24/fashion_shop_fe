import type { FieldPath, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormField } from '@/components/auth/FormField'
import { Input } from '@/components/ui/input'
import { useAttributeFieldError } from '@/hooks/admin/useAttributeFieldError'
import type { NameFormValues } from '@/schemas/admin/attributeForms'

interface NameFieldProps<TValues extends NameFormValues> {
  form: UseFormReturn<TValues>
  idPrefix: string
}

/** Name input shared by categories and sports. */
export function NameField<TValues extends NameFormValues>({
  form,
  idPrefix,
}: NameFieldProps<TValues>) {
  const { t } = useTranslation()
  const fieldError = useAttributeFieldError(form)

  // `name` is a valid path of every TValues this component accepts.
  const path = 'name' as FieldPath<TValues>
  const id = `${idPrefix}-name`
  const error = fieldError(path)

  return (
    <FormField id={id} label={t('admin.attributes.fields.name')} error={error}>
      <Input id={id} aria-invalid={Boolean(error)} {...form.register(path)} />
    </FormField>
  )
}

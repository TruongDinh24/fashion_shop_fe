import type { UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormField } from '@/components/auth/FormField'
import { Input } from '@/components/ui/input'
import { useAttributeFieldError } from '@/hooks/admin/useAttributeFieldError'
import type { BrandFormValues } from '@/schemas/admin/attributeForms'

interface BrandFieldsProps {
  form: UseFormReturn<BrandFormValues>
}

export function BrandFields({ form }: BrandFieldsProps) {
  const { t } = useTranslation()
  const fieldError = useAttributeFieldError(form)

  return (
    <FormField id="brand-name" label={t('admin.attributes.fields.name')} error={fieldError('name')}>
      <Input
        id="brand-name"
        aria-invalid={Boolean(fieldError('name'))}
        {...form.register('name')}
      />
    </FormField>
  )
}

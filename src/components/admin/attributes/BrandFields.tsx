import type { UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { SlugHint } from '@/components/admin/attributes/SlugHint'
import { FormField } from '@/components/auth/FormField'
import { Input } from '@/components/ui/input'
import { useAttributeFieldError } from '@/hooks/admin/useAttributeFieldError'
import type { BrandFormValues } from '@/schemas/admin/attributeForms'

interface BrandFieldsProps {
  form: UseFormReturn<BrandFormValues>
  isEdit: boolean
}

export function BrandFields({ form, isEdit }: BrandFieldsProps) {
  const { t } = useTranslation()
  const fieldError = useAttributeFieldError(form)

  return (
    <>
      <FormField id="brand-name" label={t('admin.attributes.fields.name')} error={fieldError('name')}>
        <Input
          id="brand-name"
          aria-invalid={Boolean(fieldError('name'))}
          {...form.register('name')}
        />
      </FormField>
      <FormField id="brand-slug" label={t('admin.attributes.fields.slug')} error={fieldError('slug')}>
        <Input
          id="brand-slug"
          aria-invalid={Boolean(fieldError('slug'))}
          {...form.register('slug')}
        />
        <SlugHint isEdit={isEdit} />
      </FormField>
    </>
  )
}

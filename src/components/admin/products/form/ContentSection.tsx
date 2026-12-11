import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormField } from '@/components/auth/FormField'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useProductFormMessage } from '@/hooks/admin/useProductFormMessage'
import type { ProductFormValues } from '@/schemas/admin/productForm'
import { FormSection } from './FormSection'

const ID_PREFIX = 'product-form'

/** Name and description of the product. */
export function ContentSection() {
  const { t } = useTranslation()
  const message = useProductFormMessage()
  const {
    register,
    formState: { errors },
  } = useFormContext<ProductFormValues>()

  const nameError = message(errors.name?.message)
  const descriptionError = message(errors.description?.message)

  return (
    <FormSection title={t('admin.products.form.sections.content')} testId="product-form-content">
      <div className="space-y-4">
        <FormField id={`${ID_PREFIX}-name`} label={t('admin.products.form.fields.name')} error={nameError}>
          <Input
            id={`${ID_PREFIX}-name`}
            autoComplete="off"
            className="h-10"
            aria-invalid={nameError ? true : undefined}
            aria-describedby={nameError ? `${ID_PREFIX}-name-error` : undefined}
            {...register('name')}
          />
        </FormField>

        <FormField
          id={`${ID_PREFIX}-description`}
          label={t('admin.products.form.fields.description')}
          error={descriptionError}
        >
          <Textarea
            id={`${ID_PREFIX}-description`}
            rows={5}
            aria-invalid={descriptionError ? true : undefined}
            {...register('description')}
          />
        </FormField>
      </div>
    </FormSection>
  )
}

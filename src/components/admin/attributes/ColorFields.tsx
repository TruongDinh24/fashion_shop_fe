import type { UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormField } from '@/components/auth/FormField'
import { Input } from '@/components/ui/input'
import { COLOR_PICKER_FALLBACK, HEX_COLOR_PATTERN } from '@/constants/attributes'
import { useAttributeFieldError } from '@/hooks/admin/useAttributeFieldError'
import type { ColorFormValues } from '@/schemas/admin/attributeForms'

interface ColorFieldsProps {
  form: UseFormReturn<ColorFormValues>
  isEdit: boolean
}

export function ColorFields({ form, isEdit }: ColorFieldsProps) {
  const { t } = useTranslation()
  const fieldError = useAttributeFieldError(form)
  const hex = form.watch('hex').trim()
  const pickerValue = HEX_COLOR_PATTERN.test(hex) ? hex.toLowerCase() : COLOR_PICKER_FALLBACK

  return (
    <>
      <FormField id="color-code" label={t('admin.attributes.fields.code')} error={fieldError('code')}>
        <Input
          id="color-code"
          readOnly={isEdit}
          aria-readonly={isEdit}
          aria-invalid={Boolean(fieldError('code'))}
          {...form.register('code')}
        />
        <p className="text-xs text-muted-foreground">
          {t(isEdit ? 'admin.attributes.fields.codeLockedHint' : 'admin.attributes.fields.codeHint')}
        </p>
      </FormField>

      <FormField id="color-hex" label={t('admin.attributes.fields.hex')} error={fieldError('hex')}>
        <div className="flex items-center gap-2">
          <input
            type="color"
            aria-label={t('admin.attributes.fields.hexPicker')}
            value={pickerValue}
            onChange={(event) =>
              form.setValue('hex', event.target.value.toUpperCase(), {
                shouldDirty: true,
                shouldValidate: true,
              })
            }
            className="h-8 w-12 shrink-0 cursor-pointer rounded-lg border border-input bg-transparent p-1"
          />
          <Input
            id="color-hex"
            placeholder={COLOR_PICKER_FALLBACK.toUpperCase()}
            aria-invalid={Boolean(fieldError('hex'))}
            {...form.register('hex')}
          />
        </div>
        <p className="text-xs text-muted-foreground">{t('admin.attributes.fields.hexHint')}</p>
      </FormField>

      <FormField
        id="color-label-vi"
        label={t('admin.attributes.fields.labelVi')}
        error={fieldError('labels.vi')}
      >
        <Input
          id="color-label-vi"
          aria-invalid={Boolean(fieldError('labels.vi'))}
          {...form.register('labels.vi')}
        />
      </FormField>

      <FormField
        id="color-label-en"
        label={t('admin.attributes.fields.labelEn')}
        error={fieldError('labels.en')}
      >
        <Input
          id="color-label-en"
          aria-invalid={Boolean(fieldError('labels.en'))}
          {...form.register('labels.en')}
        />
        <p className="text-xs text-muted-foreground">
          {t(isEdit ? 'admin.attributes.shared.enRemoveHint' : 'admin.attributes.shared.enOptionalHint')}
        </p>
      </FormField>
    </>
  )
}

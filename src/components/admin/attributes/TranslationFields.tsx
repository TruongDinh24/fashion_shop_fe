import type { FieldPath, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormField } from '@/components/auth/FormField'
import { Input } from '@/components/ui/input'
import { TRANSLATION_LANGUAGES, type TranslationLanguage } from '@/constants/admin'
import { useAttributeFieldError } from '@/hooks/admin/useAttributeFieldError'
import type { TranslationFormValues } from '@/schemas/admin/attributeForms'

interface TranslationFieldsProps<TValues extends { translations: TranslationFormValues }> {
  form: UseFormReturn<TValues>
  idPrefix: string
  isEdit: boolean
}

/** Vietnamese (required) and English (optional) name, for categories and sports. */
export function TranslationFields<TValues extends { translations: TranslationFormValues }>({
  form,
  idPrefix,
  isEdit,
}: TranslationFieldsProps<TValues>) {
  const { t } = useTranslation()
  const fieldError = useAttributeFieldError(form)

  // `translations.<lang>.name` is a valid path of every TValues this component accepts.
  const pathOf = (lang: TranslationLanguage) => `translations.${lang}.name` as FieldPath<TValues>

  return (
    <>
      {TRANSLATION_LANGUAGES.map((lang) => {
        const id = `${idPrefix}-${lang}-name`
        const error = fieldError(pathOf(lang))
        const label = t(lang === 'vi' ? 'admin.attributes.fields.viName' : 'admin.attributes.fields.enName')
        return (
          <fieldset key={lang} className="space-y-3" data-testid={`${idPrefix}-${lang}`}>
            <FormField id={id} label={label} error={error}>
              <Input id={id} aria-invalid={Boolean(error)} {...form.register(pathOf(lang))} />
              {lang === 'en' ? (
                <p className="text-xs text-muted-foreground">
                  {t(
                    isEdit
                      ? 'admin.attributes.shared.enRemoveHint'
                      : 'admin.attributes.shared.enOptionalHint',
                  )}
                </p>
              ) : null}
            </FormField>
          </fieldset>
        )
      })}
    </>
  )
}

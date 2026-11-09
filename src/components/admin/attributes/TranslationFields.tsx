import type { FieldPath, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { SlugHint } from '@/components/admin/attributes/SlugHint'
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

type TextKey = 'name' | 'slug'

/** Vietnamese (required) and English (optional) name + slug, for categories and sports. */
export function TranslationFields<TValues extends { translations: TranslationFormValues }>({
  form,
  idPrefix,
  isEdit,
}: TranslationFieldsProps<TValues>) {
  const { t } = useTranslation()
  const fieldError = useAttributeFieldError(form)

  // `translations.<lang>.<key>` is a valid path of every TValues this component accepts.
  const pathOf = (lang: TranslationLanguage, key: TextKey) =>
    `translations.${lang}.${key}` as FieldPath<TValues>

  const labelOf = (lang: TranslationLanguage, key: TextKey): string =>
    lang === 'vi'
      ? t(key === 'name' ? 'admin.attributes.fields.viName' : 'admin.attributes.fields.viSlug')
      : t(key === 'name' ? 'admin.attributes.fields.enName' : 'admin.attributes.fields.enSlug')

  return (
    <>
      {TRANSLATION_LANGUAGES.map((lang) => (
        <fieldset key={lang} className="space-y-3" data-testid={`${idPrefix}-${lang}`}>
          {(['name', 'slug'] as const).map((key) => {
            const id = `${idPrefix}-${lang}-${key}`
            const error = fieldError(pathOf(lang, key))
            return (
              <FormField key={key} id={id} label={labelOf(lang, key)} error={error}>
                <Input id={id} aria-invalid={Boolean(error)} {...form.register(pathOf(lang, key))} />
                {key === 'slug' ? <SlugHint isEdit={isEdit} /> : null}
                {key === 'name' && lang === 'en' ? (
                  <p className="text-xs text-muted-foreground">
                    {t(
                      isEdit
                        ? 'admin.attributes.shared.enRemoveHint'
                        : 'admin.attributes.shared.enOptionalHint',
                    )}
                  </p>
                ) : null}
              </FormField>
            )
          })}
        </fieldset>
      ))}
    </>
  )
}

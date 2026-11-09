import { useFormContext, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormField } from '@/components/auth/FormField'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { TRANSLATION_LANGUAGES, type TranslationLanguage } from '@/constants/admin'
import { useProductFormMessage } from '@/hooks/admin/useProductFormMessage'
import type { ProductFormValues } from '@/schemas/admin/productForm'
import { FormSection } from './FormSection'

interface TranslationFieldsProps {
  language: TranslationLanguage
  isEditing: boolean
}

function TranslationFields({ language, isEditing }: TranslationFieldsProps) {
  const { t } = useTranslation()
  const message = useProductFormMessage()
  const {
    register,
    formState: { errors },
  } = useFormContext<ProductFormValues>()

  const languageErrors = errors.translations?.[language]
  const nameError = message(languageErrors?.name?.message)
  const slugError = message(languageErrors?.slug?.message)
  const descriptionError = message(languageErrors?.description?.message)
  const idPrefix = `product-form-${language}`

  return (
    <div className="space-y-4">
      <FormField id={`${idPrefix}-name`} label={t('admin.products.form.fields.name')} error={nameError}>
        <Input
          id={`${idPrefix}-name`}
          autoComplete="off"
          className="h-10"
          aria-invalid={nameError ? true : undefined}
          aria-describedby={nameError ? `${idPrefix}-name-error` : undefined}
          {...register(`translations.${language}.name`)}
        />
      </FormField>

      <FormField id={`${idPrefix}-slug`} label={t('admin.products.form.fields.slug')} error={slugError}>
        <Input
          id={`${idPrefix}-slug`}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          className="h-10"
          placeholder={t(
            isEditing
              ? 'admin.products.form.placeholders.slugKeep'
              : 'admin.products.form.placeholders.slugAuto',
          )}
          aria-invalid={slugError ? true : undefined}
          aria-describedby={slugError ? `${idPrefix}-slug-error` : undefined}
          {...register(`translations.${language}.slug`)}
        />
        {isEditing ? (
          <p className="text-xs text-muted-foreground">{t('admin.products.form.hints.slugChange')}</p>
        ) : null}
      </FormField>

      <FormField
        id={`${idPrefix}-description`}
        label={t('admin.products.form.fields.description')}
        error={descriptionError}
      >
        <Textarea
          id={`${idPrefix}-description`}
          rows={5}
          aria-invalid={descriptionError ? true : undefined}
          {...register(`translations.${language}.description`)}
        />
      </FormField>
    </div>
  )
}

function EnglishPanel({ isEditing }: { isEditing: boolean }) {
  const { t } = useTranslation()
  const { setValue, control } = useFormContext<ProductFormValues>()
  const hasEnglish = useWatch({ control, name: 'hasEnglish' })

  if (!hasEnglish) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-sm text-muted-foreground">
          {t('admin.products.form.translations.englishEmpty')}
        </p>
        <Button
          type="button"
          variant="outline"
          data-testid="product-form-add-english"
          onClick={() => setValue('hasEnglish', true, { shouldDirty: true })}
        >
          {t('admin.products.form.translations.addEnglish')}
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <TranslationFields language="en" isEditing={isEditing} />
      <Button
        type="button"
        variant="destructive"
        data-testid="product-form-remove-english"
        onClick={() => setValue('hasEnglish', false, { shouldDirty: true, shouldValidate: true })}
      >
        {t('admin.products.form.translations.removeEnglish')}
      </Button>
    </div>
  )
}

interface TranslationsSectionProps {
  isEditing: boolean
}

export function TranslationsSection({ isEditing }: TranslationsSectionProps) {
  const { t } = useTranslation()
  const {
    formState: { errors },
  } = useFormContext<ProductFormValues>()

  return (
    <FormSection
      title={t('admin.products.form.sections.translations')}
      testId="product-form-translations"
    >
      <Tabs defaultValue={TRANSLATION_LANGUAGES[0]}>
        <TabsList>
          {TRANSLATION_LANGUAGES.map((language) => (
            <TabsTrigger
              key={language}
              value={language}
              data-testid={`product-form-tab-${language}`}
            >
              {t(`admin.products.form.languages.${language}`)}
              {errors.translations?.[language] ? (
                <span
                  role="img"
                  aria-label={t('admin.products.form.translations.tabHasErrors')}
                  className="ml-1.5 inline-block size-2 rounded-full bg-destructive"
                />
              ) : null}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="vi" keepMounted className="pt-2">
          <TranslationFields language="vi" isEditing={isEditing} />
        </TabsContent>
        <TabsContent value="en" keepMounted className="pt-2">
          <EnglishPanel isEditing={isEditing} />
        </TabsContent>
      </Tabs>
    </FormSection>
  )
}

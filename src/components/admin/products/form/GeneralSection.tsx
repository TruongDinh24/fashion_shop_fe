import { Controller, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormField } from '@/components/auth/FormField'
import { Input } from '@/components/ui/input'
import {
  ADMIN_PRODUCT_GENDERS,
  ADMIN_PRODUCT_STATUSES,
  CATEGORY_CHILD_PREFIX,
} from '@/constants/admin'
import { PRODUCT_GENDER_LABEL_KEYS, PRODUCT_STATUS_LABEL_KEYS } from '@/constants/adminProductForm'
import { useProductFormMessage } from '@/hooks/admin/useProductFormMessage'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { localizedName } from '@/lib/adminProductOptions'
import type { AdminCatalogOptions } from '@/schemas/admin/options'
import type { ProductFormValues } from '@/schemas/admin/productForm'
import { FormSection } from './FormSection'
import { NativeSelect } from './NativeSelect'

interface GeneralSectionProps {
  options: AdminCatalogOptions
}

export function GeneralSection({ options }: GeneralSectionProps) {
  const { t } = useTranslation()
  const message = useProductFormMessage()
  const language = useCurrentLanguage()
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ProductFormValues>()

  const basePriceError = message(errors.basePrice?.message)
  const brandError = message(errors.brand?.message)
  const categoryError = message(errors.category?.message)
  const sportsError = message(errors.sports?.message)

  return (
    <FormSection title={t('admin.products.form.sections.general')} testId="product-form-general">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="product-form-gender" label={t('admin.products.form.fields.gender')}>
          <NativeSelect id="product-form-gender" {...register('gender')}>
            {ADMIN_PRODUCT_GENDERS.map((gender) => (
              <option key={gender} value={gender}>
                {t(PRODUCT_GENDER_LABEL_KEYS[gender])}
              </option>
            ))}
          </NativeSelect>
        </FormField>

        <FormField id="product-form-status" label={t('admin.products.form.fields.status')}>
          <NativeSelect id="product-form-status" {...register('status')}>
            {ADMIN_PRODUCT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {t(PRODUCT_STATUS_LABEL_KEYS[status])}
              </option>
            ))}
          </NativeSelect>
        </FormField>

        <FormField
          id="product-form-base-price"
          label={t('admin.products.form.fields.basePrice')}
          error={basePriceError}
        >
          <Input
            id="product-form-base-price"
            inputMode="decimal"
            autoComplete="off"
            className="h-10"
            aria-invalid={basePriceError ? true : undefined}
            aria-describedby={basePriceError ? 'product-form-base-price-error' : undefined}
            {...register('basePrice')}
          />
        </FormField>

        <FormField
          id="product-form-brand"
          label={t('admin.products.form.fields.brand')}
          error={brandError}
        >
          <NativeSelect
            id="product-form-brand"
            aria-invalid={brandError ? true : undefined}
            {...register('brand')}
          >
            <option value="">{t('admin.products.form.placeholders.select')}</option>
            {options.brands.map((brand) => (
              <option key={brand.id} value={brand.slug}>
                {brand.name}
              </option>
            ))}
          </NativeSelect>
        </FormField>

        <FormField
          id="product-form-category"
          label={t('admin.products.form.fields.category')}
          error={categoryError}
        >
          <NativeSelect
            id="product-form-category"
            aria-invalid={categoryError ? true : undefined}
            {...register('category')}
          >
            <option value="">{t('admin.products.form.placeholders.select')}</option>
            {options.categories.map((parent) => (
              <optgroup key={parent.id} label={localizedName(parent.translations, language)}>
                <option value={parent.translations.vi.slug}>
                  {localizedName(parent.translations, language)}
                </option>
                {parent.children.map((child) => (
                  <option key={child.id} value={child.translations.vi.slug}>
                    {CATEGORY_CHILD_PREFIX}
                    {localizedName(child.translations, language)}
                  </option>
                ))}
              </optgroup>
            ))}
          </NativeSelect>
        </FormField>
      </div>

      <fieldset className="space-y-2" data-testid="product-form-sports">
        <legend className="text-xs font-medium uppercase tracking-wider">
          {t('admin.products.form.fields.sports')}
        </legend>
        <p className="text-sm text-muted-foreground">{t('admin.products.form.hints.sports')}</p>
        <Controller
          control={control}
          name="sports"
          render={({ field }) => (
            <div className="flex flex-wrap gap-2">
              {options.sports.map((sport) => {
                const slug = sport.translations.vi.slug
                const checked = field.value.includes(slug)
                return (
                  <label
                    key={sport.id}
                    className="flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-input px-3 text-sm has-[:checked]:border-foreground has-[:checked]:bg-foreground has-[:checked]:text-background has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50"
                  >
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={checked}
                      onChange={() =>
                        field.onChange(
                          checked
                            ? field.value.filter((value) => value !== slug)
                            : [...field.value, slug],
                        )
                      }
                    />
                    {localizedName(sport.translations, language)}
                  </label>
                )
              })}
            </div>
          )}
        />
        {sportsError ? (
          <p role="alert" className="text-sm text-destructive">
            {sportsError}
          </p>
        ) : null}
      </fieldset>
    </FormSection>
  )
}

import { Trash2 } from 'lucide-react'
import { useFormContext, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormField } from '@/components/auth/FormField'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SIZE_DATALIST_ID } from '@/constants/adminProductForm'
import { useProductFormMessage } from '@/hooks/admin/useProductFormMessage'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import type { OptionColor } from '@/schemas/admin/options'
import type { ProductFormValues } from '@/schemas/admin/productForm'
import { NativeSelect } from './NativeSelect'

interface VariantRowProps {
  index: number
  colors: readonly OptionColor[]
  onRemove: (index: number) => void
}

export function VariantRow({ index, colors, onRemove }: VariantRowProps) {
  const { t } = useTranslation()
  const message = useProductFormMessage()
  const language = useCurrentLanguage()
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ProductFormValues>()

  const isExisting = useWatch({ control, name: `variants.${index}.isExisting` })
  const colorCode = useWatch({ control, name: `variants.${index}.color` })
  const swatchHex = colors.find((color) => color.code === colorCode)?.hex ?? null

  const rowErrors = errors.variants?.[index]
  const skuError = message(rowErrors?.sku?.message)
  const sizeError = message(rowErrors?.size?.message)
  const colorError = message(rowErrors?.color?.message)
  const priceError = message(rowErrors?.price?.message)
  const stockError = message(rowErrors?.stockQuantity?.message)
  const id = `product-form-variant-${index}`

  return (
    <div
      data-testid={`product-form-variant-${index}`}
      className="grid grid-cols-2 gap-3 border border-border p-3 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr_0.8fr_auto] lg:items-start"
    >
      <div className="col-span-2 lg:col-span-1">
        <FormField id={`${id}-sku`} label={t('admin.products.form.fields.sku')} error={skuError}>
          <Input
            id={`${id}-sku`}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            className="h-10"
            readOnly={isExisting}
            title={isExisting ? t('admin.products.form.variants.skuLocked') : undefined}
            aria-invalid={skuError ? true : undefined}
            aria-describedby={skuError ? `${id}-sku-error` : undefined}
            {...register(`variants.${index}.sku`)}
          />
        </FormField>
      </div>

      <FormField id={`${id}-size`} label={t('admin.products.form.fields.size')} error={sizeError}>
        <Input
          id={`${id}-size`}
          list={SIZE_DATALIST_ID}
          autoComplete="off"
          className="h-10"
          aria-invalid={sizeError ? true : undefined}
          aria-describedby={sizeError ? `${id}-size-error` : undefined}
          {...register(`variants.${index}.size`)}
        />
      </FormField>

      <FormField id={`${id}-color`} label={t('admin.products.form.fields.color')} error={colorError}>
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            data-testid={`${id}-swatch`}
            className="size-6 shrink-0 rounded-full border border-border"
            style={swatchHex ? { backgroundColor: swatchHex } : undefined}
          />
          <NativeSelect
            id={`${id}-color`}
            aria-invalid={colorError ? true : undefined}
            {...register(`variants.${index}.color`)}
          >
            <option value="">{t('admin.products.form.placeholders.select')}</option>
            {colors.map((color) => (
              <option key={color.code} value={color.code}>
                {color.labels[language] ?? color.labels.vi}
              </option>
            ))}
          </NativeSelect>
        </div>
      </FormField>

      <FormField
        id={`${id}-price`}
        label={t('admin.products.form.fields.variantPrice')}
        error={priceError}
      >
        <Input
          id={`${id}-price`}
          inputMode="decimal"
          autoComplete="off"
          className="h-10"
          placeholder={t('admin.products.form.placeholders.variantPrice')}
          aria-invalid={priceError ? true : undefined}
          aria-describedby={priceError ? `${id}-price-error` : undefined}
          {...register(`variants.${index}.price`)}
        />
      </FormField>

      <FormField id={`${id}-stock`} label={t('admin.products.form.fields.stock')} error={stockError}>
        <Input
          id={`${id}-stock`}
          inputMode="numeric"
          autoComplete="off"
          className="h-10"
          aria-invalid={stockError ? true : undefined}
          aria-describedby={stockError ? `${id}-stock-error` : undefined}
          {...register(`variants.${index}.stockQuantity`)}
        />
      </FormField>

      <div className="col-span-2 flex justify-end lg:col-span-1 lg:pt-6">
        <Button
          type="button"
          variant="destructive"
          size="icon-lg"
          data-testid={`${id}-remove`}
          aria-label={t('admin.products.form.variants.remove')}
          onClick={() => onRemove(index)}
        >
          <Trash2 />
        </Button>
      </div>
    </div>
  )
}

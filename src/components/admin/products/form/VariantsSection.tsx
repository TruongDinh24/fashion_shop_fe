import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useFieldArray, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { SIZE_DATALIST_ID } from '@/constants/adminProductForm'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { emptyVariant } from '@/lib/adminProductForm'
import { variantLabel } from '@/lib/adminVariantLabel'
import type { AdminCatalogOptions } from '@/schemas/admin/options'
import type { ProductFormValues } from '@/schemas/admin/productForm'
import { FormSection } from './FormSection'
import { RemoveVariantDialog } from './RemoveVariantDialog'
import { VariantRow } from './VariantRow'

interface VariantsSectionProps {
  options: AdminCatalogOptions
}

export function VariantsSection({ options }: VariantsSectionProps) {
  const { t } = useTranslation()
  const language = useCurrentLanguage()
  const { control, getValues, setValue } = useFormContext<ProductFormValues>()
  const { fields, append, remove } = useFieldArray({ control, name: 'variants' })
  const [pendingRemoval, setPendingRemoval] = useState<number | null>(null)

  /** A removed variant must not stay linked from images: the server would answer 422. */
  function removeAt(index: number) {
    const sku = getValues(`variants.${index}.sku`).trim()
    getValues('images').forEach((image, imageIndex) => {
      if (sku !== '' && image.variantSku === sku) {
        setValue(`images.${imageIndex}.variantSku`, '', { shouldDirty: true })
      }
    })
    remove(index)
  }

  function requestRemoval(index: number) {
    // A saved variant is deleted on the server (with its stock): ask first.
    if (getValues(`variants.${index}.isExisting`)) {
      setPendingRemoval(index)
      return
    }
    removeAt(index)
  }

  const pendingLabel =
    pendingRemoval === null
      ? null
      : variantLabel(getValues(`variants.${pendingRemoval}`), options.colors, language)

  return (
    <FormSection
      title={t('admin.products.form.sections.variants')}
      testId="product-form-variants"
      actions={
        <Button
          type="button"
          variant="outline"
          data-testid="product-form-add-variant"
          onClick={() => append(emptyVariant())}
        >
          <Plus />
          {t('admin.products.form.variants.add')}
        </Button>
      }
    >
      <datalist id={SIZE_DATALIST_ID}>
        {options.sizes.map((size) => (
          <option key={size} value={size} />
        ))}
      </datalist>

      {fields.length === 0 ? (
        <p className="text-sm text-muted-foreground">{t('admin.products.form.variants.empty')}</p>
      ) : (
        <div className="space-y-3">
          {fields.map((field, index) => (
            <VariantRow
              key={field.id}
              index={index}
              colors={options.colors}
              onRemove={requestRemoval}
            />
          ))}
        </div>
      )}

      <RemoveVariantDialog
        label={pendingLabel}
        onCancel={() => setPendingRemoval(null)}
        onConfirm={() => {
          if (pendingRemoval !== null) {
            removeAt(pendingRemoval)
          }
          setPendingRemoval(null)
        }}
      />
    </FormSection>
  )
}

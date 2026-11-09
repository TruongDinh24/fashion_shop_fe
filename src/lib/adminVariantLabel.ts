import type { Language } from '@/constants/i18n'
import type { OptionColor } from '@/schemas/admin/options'
import type { ProductFormVariant } from '@/schemas/admin/productForm'

export interface VariantOption {
  sku: string
  label: string
}

const LABEL_SEPARATOR = ' / '
const MISSING_PART = '…'

/** Human name of a variant ("Đen / 42"): the admin never sees the SKU. */
export function variantLabel(
  variant: Pick<ProductFormVariant, 'color' | 'size'>,
  colors: readonly OptionColor[],
  language: Language,
): string {
  const color = colors.find((candidate) => candidate.code === variant.color)
  const colorName = color ? (color.labels[language] ?? color.labels.vi) : MISSING_PART
  const size = variant.size.trim() === '' ? MISSING_PART : variant.size.trim()
  return `${colorName}${LABEL_SEPARATOR}${size}`
}

export function toVariantOptions(
  variants: readonly ProductFormVariant[],
  colors: readonly OptionColor[],
  language: Language,
): VariantOption[] {
  return variants
    .filter((variant) => variant.sku.trim() !== '')
    .map((variant) => ({
      sku: variant.sku.trim(),
      label: variantLabel(variant, colors, language),
    }))
}

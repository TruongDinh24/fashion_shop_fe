import { useCallback, useMemo, useState } from 'react'
import type { ProductDetail } from '@/schemas/catalog'
import { getColorOptions, getDefaultColor, getSizeOptions } from '@/lib/variants'

interface Selection {
  productId: string
  colorCode: string | null
  size: string | null
}

/**
 * Selected color/size live above the detail view. Color codes and sizes are language-independent,
 * so the selection survives a language switch (the view unmounts while the new language loads).
 * A selection only applies to the product it was made on, and is re-validated against the current
 * variants: a color that vanished falls back to the default, a size that is no longer in stock
 * for the color is cleared.
 */
export function useVariantSelection(product: ProductDetail | undefined) {
  const [selection, setSelection] = useState<Selection | null>(null)

  const colors = useMemo(() => (product ? getColorOptions(product.variants) : []), [product])
  const defaultColor = getDefaultColor(colors)

  const own = product && selection?.productId === product.id ? selection : null
  const storedColorIsValid = own?.colorCode != null && colors.some((c) => c.code === own.colorCode)
  const colorCode = own && storedColorIsValid ? own.colorCode : defaultColor

  const storedSize = own?.size ?? null
  const sizeIsAvailable =
    product !== undefined &&
    storedSize !== null &&
    getSizeOptions(product.variants, colorCode, []).some(
      (option) => option.size === storedSize && option.available,
    )
  const size = sizeIsAvailable ? storedSize : null

  const selectColor = useCallback(
    (code: string) => {
      if (!product) {
        return
      }
      // Keep the size only if it still exists in stock for the new color.
      const keepSize =
        size !== null &&
        getSizeOptions(product.variants, code, []).some(
          (option) => option.size === size && option.available,
        )
      setSelection({ productId: product.id, colorCode: code, size: keepSize ? size : null })
    },
    [product, size],
  )

  const selectSize = useCallback(
    (next: string) => {
      if (product) {
        setSelection({ productId: product.id, colorCode, size: next })
      }
    },
    [product, colorCode],
  )

  return { colorCode, size, selectColor, selectSize }
}

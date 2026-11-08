import type { ColorOption } from '@/components/catalog/detail/ColorSwatches'
import type { SizeOption } from '@/components/catalog/detail/SizeSelector'
import type { ProductVariant } from '@/schemas/catalog'

/** Unique colors in first-seen order; a color is available if any of its variants is in stock. */
export function getColorOptions(variants: readonly ProductVariant[]): ColorOption[] {
  const byCode = new Map<string, ColorOption>()

  for (const variant of variants) {
    const existing = byCode.get(variant.colorCode)
    byCode.set(variant.colorCode, {
      code: variant.colorCode,
      label: variant.color,
      hex: variant.colorHex,
      available: (existing?.available ?? false) || variant.inStock,
    })
  }

  return [...byCode.values()]
}

/** Sizes follow `sizeOrder` (server-provided) when known, then first-seen order. */
export function getSizeOptions(
  variants: readonly ProductVariant[],
  colorCode: string | null,
  sizeOrder: readonly string[],
): SizeOption[] {
  const availability = new Map<string, boolean>()

  for (const variant of variants) {
    const current = availability.get(variant.size) ?? false
    const matchesColor = colorCode === null || variant.colorCode === colorCode
    availability.set(variant.size, current || (matchesColor && variant.inStock))
  }

  const rank = (size: string): number => {
    const index = sizeOrder.indexOf(size)
    return index === -1 ? Number.MAX_SAFE_INTEGER : index
  }

  return [...availability.entries()]
    .map(([size, available]) => ({ size, available }))
    .sort((a, b) => rank(a.size) - rank(b.size))
}

export function findVariant(
  variants: readonly ProductVariant[],
  colorCode: string | null,
  size: string | null,
): ProductVariant | undefined {
  if (colorCode === null || size === null) {
    return undefined
  }
  return variants.find((variant) => variant.colorCode === colorCode && variant.size === size)
}

export function getDefaultColor(colors: readonly ColorOption[]): string | null {
  return (colors.find((color) => color.available) ?? colors[0])?.code ?? null
}

import { MAX_QTY_PER_LINE, MIN_QTY } from '@/constants/cart'
import type { CartLine } from '@/schemas/cart'
import type { ProductDetail, ProductVariant } from '@/schemas/catalog'

type LineLimits = Pick<CartLine, 'stockQuantity'>

/** Highest quantity a line may hold: the per-line cap, lowered by known stock. */
export function getLineMax(line: LineLimits): number {
  return Math.min(MAX_QTY_PER_LINE, line.stockQuantity)
}

export function clampQuantity(quantity: number, max: number): number {
  if (!Number.isFinite(quantity)) {
    return MIN_QTY
  }
  return Math.max(MIN_QTY, Math.min(Math.trunc(quantity), max))
}

/** Adds a line, merging with an existing line of the same variant. Lines past their max are capped. */
export function addLine(lines: readonly CartLine[], incoming: CartLine): CartLine[] {
  const existing = lines.find((line) => line.variantId === incoming.variantId)

  if (!existing) {
    const max = getLineMax(incoming)
    return max < MIN_QTY ? [...lines] : [...lines, { ...incoming, quantity: clampQuantity(incoming.quantity, max) }]
  }

  // Fresh snapshot (price, stock, name) wins; quantities add up.
  const merged: CartLine = {
    ...incoming,
    addedAt: existing.addedAt,
    quantity: clampQuantity(existing.quantity + incoming.quantity, getLineMax(incoming)),
  }
  return lines.map((line) => (line.variantId === incoming.variantId ? merged : line))
}

export function setLineQuantity(
  lines: readonly CartLine[],
  variantId: string,
  quantity: number,
): CartLine[] {
  return lines.map((line) =>
    line.variantId === variantId
      ? { ...line, quantity: clampQuantity(quantity, getLineMax(line)) }
      : line,
  )
}

export function removeLine(lines: readonly CartLine[], variantId: string): CartLine[] {
  return lines.filter((line) => line.variantId !== variantId)
}

export function getItemCount(lines: readonly CartLine[]): number {
  return lines.reduce((total, line) => total + line.quantity, 0)
}

export function getSubtotal(lines: readonly CartLine[]): number {
  return lines.reduce((total, line) => total + line.unitPrice * line.quantity, 0)
}

export function getLineQuantity(lines: readonly CartLine[], variantId: string): number {
  return lines.find((line) => line.variantId === variantId)?.quantity ?? 0
}

/** Image of the variant itself when there is one, else the product thumbnail. */
function pickImageUrl(product: ProductDetail, variant: ProductVariant): string | null {
  const variantImage = [...product.images]
    .sort((a, b) => a.position - b.position)
    .find((image) => image.variantId === variant.id)
  return variantImage?.url ?? product.thumbnailUrl
}

/**
 * Snapshot of the variant at add time. Known limitations until a cart API exists:
 * - price, stock and name are not refreshed afterwards (name stays in the language used when adding);
 * - the subtotal sums `unitPrice` as-is, assuming a single currency (VND) across all lines.
 */
export function buildCartLine(
  product: ProductDetail,
  variant: ProductVariant,
  quantity: number,
  addedAt: Date = new Date(),
): CartLine {
  return {
    variantId: variant.id,
    productId: product.id,
    sku: variant.sku,
    slug: product.slug,
    name: product.name,
    colorLabel: variant.color,
    colorHex: variant.colorHex,
    size: variant.size,
    unitPrice: variant.price,
    currency: product.currency,
    imageUrl: pickImageUrl(product, variant),
    stockQuantity: variant.stockQuantity,
    quantity,
    addedAt: addedAt.toISOString(),
  }
}

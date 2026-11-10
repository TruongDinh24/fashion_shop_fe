import { z } from 'zod'
import { MIN_QTY } from '@/constants/cart'

export const cartLineSchema = z.object({
  variantId: z.string().min(1),
  productId: z.string().min(1),
  sku: z.string(),
  slug: z.string().min(1),
  /** Product name in the language active when the line was added. */
  name: z.string(),
  colorLabel: z.string(),
  colorHex: z.string(),
  size: z.string(),
  unitPrice: z.number().nonnegative(),
  currency: z.string(),
  imageUrl: z.string().nullable(),
  /** Stock known when the line was added; caps the quantity until a real cart API exists. */
  stockQuantity: z.number().int().nonnegative(),
  quantity: z.number().int().min(MIN_QTY),
  addedAt: z.string(),
})

export const persistedCartSchema = z.object({
  lines: z.array(cartLineSchema),
})

/**
 * Outer shape only: each line is validated on its own afterwards, so one bad line
 * (tampered, older shape) drops just that line instead of the whole cart.
 */
export const storedCartEnvelopeSchema = z.object({
  lines: z.array(z.json()),
})

export type CartLine = z.infer<typeof cartLineSchema>
export type PersistedCart = z.infer<typeof persistedCartSchema>

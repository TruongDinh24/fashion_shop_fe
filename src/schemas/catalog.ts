import { z } from 'zod'

const HEX_COLOR_PATTERN = /^#[0-9a-fA-F]{3,8}$/

const SAFE_IMAGE_PROTOCOLS: readonly string[] = ['http:', 'https:']
const RELATIVE_URL_BASE = 'http://relative.invalid'

const hexColorSchema = z.string().regex(HEX_COLOR_PATTERN)
const priceSchema = z.number().nonnegative()

function isSafeImageUrl(value: string): boolean {
  try {
    // Relative paths resolve against the dummy http base; javascript:, data: etc. are rejected.
    return SAFE_IMAGE_PROTOCOLS.includes(new URL(value, RELATIVE_URL_BASE).protocol)
  } catch {
    return false
  }
}

/**
 * An unsafe image URL (javascript:, data:, ...) degrades to "no image" (placeholder) instead of
 * failing the page. Only the URL value is sanitized: a missing key or wrong type still fails
 * validation, so contract drift is not silently hidden.
 */
const nullableImageUrlSchema = z
  .string()
  .nullable()
  .transform((value) => (value !== null && isSafeImageUrl(value) ? value : null))
const requiredImageUrlSchema = z
  .string()
  .transform((value) => (isSafeImageUrl(value) ? value : ''))

const namedSlugSchema = z.object({
  name: z.string(),
  slug: z.string(),
})

export const productListItemSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  gender: z.string(),
  currency: z.string(),
  brand: namedSlugSchema,
  category: namedSlugSchema,
  thumbnailUrl: nullableImageUrlSchema,
  priceMin: priceSchema,
  priceMax: priceSchema,
})

export const paginationSchema = z.object({
  page: z.number().int().min(1),
  limit: z.number().int().min(1),
  total: z.number().int().nonnegative(),
  totalPages: z.number().int().nonnegative(),
})

export const productListSchema = z.object({
  items: z.array(productListItemSchema),
  pagination: paginationSchema,
})

export const productVariantSchema = z.object({
  id: z.string(),
  sku: z.string(),
  size: z.string(),
  color: z.string(),
  colorCode: z.string(),
  colorHex: hexColorSchema,
  price: priceSchema,
  stockQuantity: z.number().int().nonnegative(),
  inStock: z.boolean(),
})

export const productImageSchema = z.object({
  id: z.string(),
  url: requiredImageUrlSchema,
  alt: z.string().nullable(),
  position: z.number().int(),
  variantId: z.string().nullable(),
})

export const productDetailSchema = productListItemSchema.extend({
  description: z.string().nullable(),
  basePrice: priceSchema,
  createdAt: z.string(),
  sports: z.array(namedSlugSchema),
  variants: z.array(productVariantSchema),
  images: z.array(productImageSchema),
})

export const productDetailResponseSchema = z.object({
  product: productDetailSchema,
})

const categoryNodeSchema = namedSlugSchema.extend({
  children: z.array(namedSlugSchema).default([]),
})

export const catalogFiltersSchema = z.object({
  categories: z.array(categoryNodeSchema),
  brands: z.array(namedSlugSchema),
  sports: z.array(namedSlugSchema),
  colors: z.array(z.object({ code: z.string(), label: z.string(), hex: hexColorSchema })),
  sizes: z.array(z.string()),
  genders: z.array(z.string()),
  sorts: z.array(z.string()),
  price: z.object({ min: priceSchema, max: priceSchema }).nullable(),
})

export type ProductListItem = z.infer<typeof productListItemSchema>
export type Pagination = z.infer<typeof paginationSchema>
export type ProductList = z.infer<typeof productListSchema>
export type ProductVariant = z.infer<typeof productVariantSchema>
export type ProductImageData = z.infer<typeof productImageSchema>
export type ProductDetail = z.infer<typeof productDetailSchema>
export type CatalogFilters = z.infer<typeof catalogFiltersSchema>
export type CategoryNode = z.infer<typeof categoryNodeSchema>
export type NamedSlug = z.infer<typeof namedSlugSchema>

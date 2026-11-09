import { z } from 'zod'
import {
  ADMIN_PRODUCT_GENDERS,
  ADMIN_PRODUCT_STATUSES,
} from '@/constants/admin'
import { nullableImageUrlSchema, requiredImageUrlSchema } from '@/schemas/imageUrl'
import {
  namedRefSchema,
  paginationSchema,
  timestampSchema,
} from './common'

const statusSchema = z.enum(ADMIN_PRODUCT_STATUSES)
const genderSchema = z.enum(ADMIN_PRODUCT_GENDERS)

export const adminProductListItemSchema = z.object({
  id: z.string(),
  status: statusSchema,
  gender: genderSchema,
  name: z.string(),
  slug: z.string(),
  brand: namedRefSchema,
  category: namedRefSchema,
  basePrice: z.number(),
  thumbnailUrl: nullableImageUrlSchema,
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
})

export const adminProductListSchema = z.object({
  items: z.array(adminProductListItemSchema),
  pagination: paginationSchema,
})

const adminTranslationSchema = z.object({
  name: z.string(),
  slug: z.string(),
  description: z.string(),
})

export const adminVariantSchema = z.object({
  id: z.string(),
  sku: z.string(),
  size: z.string(),
  colorCode: z.string(),
  /** Stored override; `null` means "use basePrice". */
  price: z.number().nullable(),
  effectivePrice: z.number(),
  stockQuantity: z.number().int(),
})

export const adminImageSchema = z.object({
  id: z.string(),
  url: requiredImageUrlSchema,
  alt: z.string(),
  position: z.number().int(),
  variantId: z.string().nullable(),
  variantSku: z.string().nullable(),
})

export const adminProductDetailSchema = z.object({
  id: z.string(),
  status: statusSchema,
  gender: genderSchema,
  currency: z.string(),
  basePrice: z.number(),
  brand: namedRefSchema,
  category: namedRefSchema,
  translations: z.object({
    vi: adminTranslationSchema,
    en: adminTranslationSchema.nullable(),
  }),
  sports: z.array(namedRefSchema),
  variants: z.array(adminVariantSchema),
  images: z.array(adminImageSchema),
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
})

export const adminProductResponseSchema = z.object({
  product: adminProductDetailSchema,
})

export type AdminProductListItem = z.infer<typeof adminProductListItemSchema>
export type AdminProductList = z.infer<typeof adminProductListSchema>
export type AdminVariant = z.infer<typeof adminVariantSchema>
export type AdminImage = z.infer<typeof adminImageSchema>
export type AdminProductDetail = z.infer<typeof adminProductDetailSchema>

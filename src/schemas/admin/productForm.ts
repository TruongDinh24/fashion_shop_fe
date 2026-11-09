import { z } from 'zod'
import { ADMIN_PRODUCT_GENDERS, ADMIN_PRODUCT_STATUSES } from '@/constants/admin'
import {
  PRODUCT_FORM_VALIDATION_KEYS as KEYS,
  PRODUCT_DESCRIPTION_MAX_LENGTH,
  PRODUCT_IMAGE_ALT_MAX_LENGTH,
  PRODUCT_IMAGE_REFERENCE_PATTERN,
  PRODUCT_IMAGE_URL_MAX_LENGTH,
  PRODUCT_INT_MAX,
  PRODUCT_MAX_VARIANTS,
  PRODUCT_NAME_MAX_LENGTH,
  PRODUCT_SIZE_MAX_LENGTH,
  PRODUCT_SKU_MAX_LENGTH,
  PRODUCT_SLUG_MAX_LENGTH,
  PRODUCT_SLUG_PATTERN,
} from '@/constants/adminProductForm'
import { PRODUCT_MAX_IMAGES } from '@/constants/upload'
import { isSafeImageUrl } from '@/schemas/imageUrl'

function isNonNegativeInteger(value: string): boolean {
  const trimmed = value.trim()
  if (trimmed === '') {
    return false
  }
  const parsed = Number(trimmed)
  return Number.isInteger(parsed) && parsed >= 0 && parsed <= PRODUCT_INT_MAX
}

function isValidImageUrl(value: string): boolean {
  return PRODUCT_IMAGE_REFERENCE_PATTERN.test(value) && isSafeImageUrl(value)
}

const requiredText = z.string().trim().min(1, { message: KEYS.REQUIRED })

const translationSchema = z.object({
  name: z.string().trim().max(PRODUCT_NAME_MAX_LENGTH, { message: KEYS.NAME_TOO_LONG }),
  /** Blank means "derive it from the name". */
  slug: z
    .string()
    .trim()
    .refine(
      (value) =>
        value === '' ||
        (value.length <= PRODUCT_SLUG_MAX_LENGTH && PRODUCT_SLUG_PATTERN.test(value)),
      { message: KEYS.SLUG_INVALID },
    ),
  description: z.string().max(PRODUCT_DESCRIPTION_MAX_LENGTH, { message: KEYS.DESCRIPTION_TOO_LONG }),
})

const variantSchema = z.object({
  sku: requiredText.max(PRODUCT_SKU_MAX_LENGTH, { message: KEYS.SKU_TOO_LONG }),
  size: requiredText.max(PRODUCT_SIZE_MAX_LENGTH, { message: KEYS.SIZE_TOO_LONG }),
  color: requiredText,
  /** Blank means "use the base price". */
  price: z.string().refine((value) => value.trim() === '' || isNonNegativeInteger(value), {
    message: KEYS.PRICE_INVALID,
  }),
  stockQuantity: z.string().refine(isNonNegativeInteger, { message: KEYS.STOCK_INVALID }),
  /** True for variants loaded from the server: their SKU is the match key and stays read-only. */
  isExisting: z.boolean(),
})

const imageSchema = z.object({
  url: z
    .string()
    .trim()
    .min(1, { message: KEYS.URL_INVALID })
    .max(PRODUCT_IMAGE_URL_MAX_LENGTH, { message: KEYS.URL_INVALID })
    .refine(isValidImageUrl, { message: KEYS.URL_INVALID }),
  alt: z.string().max(PRODUCT_IMAGE_ALT_MAX_LENGTH, { message: KEYS.ALT_TOO_LONG }),
  /** Blank means "not linked to a variant". */
  variantSku: z.string(),
})

export const productFormSchema = z
  .object({
    gender: z.enum(ADMIN_PRODUCT_GENDERS),
    status: z.enum(ADMIN_PRODUCT_STATUSES),
    basePrice: z.string().refine(isNonNegativeInteger, { message: KEYS.PRICE_INVALID }),
    brand: requiredText,
    category: requiredText,
    sports: z.array(z.string()),
    hasEnglish: z.boolean(),
    translations: z.object({ vi: translationSchema, en: translationSchema }),
    variants: z.array(variantSchema),
    images: z.array(imageSchema),
  })
  .superRefine((values, context) => {
    if (values.translations.vi.name === '') {
      context.addIssue({ code: 'custom', path: ['translations', 'vi', 'name'], message: KEYS.REQUIRED })
    }
    if (values.hasEnglish && values.translations.en.name === '') {
      context.addIssue({ code: 'custom', path: ['translations', 'en', 'name'], message: KEYS.REQUIRED })
    }

    if (values.variants.length > PRODUCT_MAX_VARIANTS) {
      context.addIssue({ code: 'custom', path: ['variants'], message: KEYS.TOO_MANY_VARIANTS })
    }

    const seenSkus = new Set<string>()
    const seenCombinations = new Set<string>()
    values.variants.forEach((variant, index) => {
      const sku = variant.sku.trim()
      if (sku !== '' && seenSkus.has(sku)) {
        context.addIssue({
          code: 'custom',
          path: ['variants', index, 'sku'],
          message: KEYS.SKU_DUPLICATE,
        })
      }
      seenSkus.add(sku)

      const combination = `${variant.size.trim()}\u0000${variant.color}`
      if (variant.size.trim() !== '' && variant.color !== '' && seenCombinations.has(combination)) {
        context.addIssue({
          code: 'custom',
          path: ['variants', index, 'color'],
          message: KEYS.VARIANT_DUPLICATE,
        })
      }
      seenCombinations.add(combination)
    })

    const seenUrls = new Set<string>()
    values.images.forEach((image, index) => {
      if (image.variantSku !== '' && !seenSkus.has(image.variantSku)) {
        context.addIssue({
          code: 'custom',
          path: ['images', index, 'variantSku'],
          message: KEYS.VARIANT_SKU_UNKNOWN,
        })
      }

      const url = image.url.trim()
      if (url !== '' && seenUrls.has(url)) {
        context.addIssue({
          code: 'custom',
          path: ['images', index, 'url'],
          message: KEYS.URL_DUPLICATE,
        })
      }
      seenUrls.add(url)
    })

    if (values.images.length > PRODUCT_MAX_IMAGES) {
      context.addIssue({ code: 'custom', path: ['images'], message: KEYS.TOO_MANY_IMAGES })
    }
  })

export type ProductFormValues = z.infer<typeof productFormSchema>
export type ProductFormVariant = ProductFormValues['variants'][number]
export type ProductFormImage = ProductFormValues['images'][number]
export type ProductFormTranslation = ProductFormValues['translations']['vi']

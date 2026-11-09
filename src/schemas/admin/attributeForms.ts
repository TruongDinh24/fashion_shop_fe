import { z } from 'zod'
import {
  ATTRIBUTE_VALIDATION_KEYS,
  COLOR_CODE_PATTERN,
  HEX_COLOR_PATTERN,
  INTEGER_PATTERN,
} from '@/constants/attributes'

/**
 * Form values are plain strings (empty string = "not set") so they bind to inputs directly.
 * Error messages are i18n keys from ATTRIBUTE_VALIDATION_KEYS, translated by the form.
 */
const requiredText = z.string().trim().min(1, ATTRIBUTE_VALIDATION_KEYS.REQUIRED)
const optionalText = z.string().trim()

const viTextSchema = z.object({ name: requiredText, slug: optionalText })

/** English is optional, but a slug without a name cannot create a translation. */
const enTextSchema = z
  .object({ name: optionalText, slug: optionalText })
  .refine((value) => value.slug === '' || value.name !== '', {
    path: ['name'],
    message: ATTRIBUTE_VALIDATION_KEYS.REQUIRED,
  })

const translationsSchema = z.object({ vi: viTextSchema, en: enTextSchema })

export const brandFormSchema = z.object({ name: requiredText, slug: optionalText })

export const categoryFormSchema = z.object({
  parentId: z.string(),
  sortOrder: z
    .string()
    .trim()
    .refine((value) => value === '' || INTEGER_PATTERN.test(value), ATTRIBUTE_VALIDATION_KEYS.INTEGER),
  translations: translationsSchema,
})

export const sportFormSchema = z.object({ translations: translationsSchema })

export const colorFormSchema = z.object({
  code: z.string().trim().regex(COLOR_CODE_PATTERN, ATTRIBUTE_VALIDATION_KEYS.COLOR_CODE),
  hex: z
    .string()
    .trim()
    .refine((value) => value === '' || HEX_COLOR_PATTERN.test(value), ATTRIBUTE_VALIDATION_KEYS.HEX),
  labels: z.object({ vi: requiredText, en: optionalText }),
})

export type BrandFormValues = z.infer<typeof brandFormSchema>
export type CategoryFormValues = z.infer<typeof categoryFormSchema>
export type SportFormValues = z.infer<typeof sportFormSchema>
export type ColorFormValues = z.infer<typeof colorFormSchema>
export type TranslationFormValues = z.infer<typeof translationsSchema>

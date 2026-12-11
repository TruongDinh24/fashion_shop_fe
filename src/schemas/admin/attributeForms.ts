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

/** Slugs are not form fields: the server derives and keeps them. */
const nameFormSchema = z.object({ name: requiredText })

export const brandFormSchema = nameFormSchema

export const categoryFormSchema = nameFormSchema.extend({
  parentId: z.string(),
  sortOrder: z
    .string()
    .trim()
    .refine((value) => value === '' || INTEGER_PATTERN.test(value), ATTRIBUTE_VALIDATION_KEYS.INTEGER),
})

export const sportFormSchema = nameFormSchema

export const colorFormSchema = z.object({
  code: z.string().trim().regex(COLOR_CODE_PATTERN, ATTRIBUTE_VALIDATION_KEYS.COLOR_CODE),
  hex: z
    .string()
    .trim()
    .refine((value) => value === '' || HEX_COLOR_PATTERN.test(value), ATTRIBUTE_VALIDATION_KEYS.HEX),
  label: requiredText,
})

export type BrandFormValues = z.infer<typeof brandFormSchema>
export type CategoryFormValues = z.infer<typeof categoryFormSchema>
export type SportFormValues = z.infer<typeof sportFormSchema>
export type ColorFormValues = z.infer<typeof colorFormSchema>
export type NameFormValues = z.infer<typeof nameFormSchema>

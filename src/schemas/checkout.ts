import { z } from 'zod'
import {
  PHONE_SEPARATOR_PATTERN,
  PHONE_SEPARATOR_REPLACEMENT,
  PHONE_VN_PATTERN,
  SHIPPING_LIMITS,
  VALIDATION_KEYS,
} from '@/constants/validation'
import { tooLongMessage } from '@/lib/validationMessage'

/** Trimmed, required text. Messages are i18n keys, translated at render time. */
function requiredText(max: number) {
  return z
    .string()
    .trim()
    .min(1, { message: VALIDATION_KEYS.REQUIRED })
    .max(max, { message: tooLongMessage(max) })
}

export function normalizePhone(phone: string): string {
  return phone.replace(PHONE_SEPARATOR_PATTERN, PHONE_SEPARATOR_REPLACEMENT)
}

const phoneSchema = z
  .string()
  .trim()
  .min(1, { message: VALIDATION_KEYS.REQUIRED })
  .max(SHIPPING_LIMITS.PHONE_MAX, { message: VALIDATION_KEYS.PHONE_INVALID })
  .transform(normalizePhone)
  .pipe(z.string().regex(PHONE_VN_PATTERN, { message: VALIDATION_KEYS.PHONE_INVALID }))

export const checkoutFormSchema = z.object({
  shipping: z.object({
    recipientName: requiredText(SHIPPING_LIMITS.RECIPIENT_NAME_MAX),
    phone: phoneSchema,
    addressLine: requiredText(SHIPPING_LIMITS.ADDRESS_LINE_MAX),
    ward: requiredText(SHIPPING_LIMITS.AREA_NAME_MAX),
    district: requiredText(SHIPPING_LIMITS.AREA_NAME_MAX),
    province: requiredText(SHIPPING_LIMITS.AREA_NAME_MAX),
  }),
  note: z
    .string()
    .trim()
    .max(SHIPPING_LIMITS.NOTE_MAX, { message: tooLongMessage(SHIPPING_LIMITS.NOTE_MAX) }),
})

/** What the inputs hold (raw text). */
export type CheckoutFormInput = z.input<typeof checkoutFormSchema>
/** What a valid submit yields (trimmed, phone stripped of separators). */
export type CheckoutFormValues = z.output<typeof checkoutFormSchema>

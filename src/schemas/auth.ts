import { z } from 'zod'
import {
  EMAIL_MAX_LENGTH,
  FULL_NAME_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_PATTERN,
  VALIDATION_KEYS,
} from '@/constants/validation'

/**
 * Schemas carry i18n keys, never display text. Components translate the key
 * at render time so the text lives in the locale file, not in the schema.
 */
const emailSchema = z
  .string()
  .trim()
  .min(1, { message: VALIDATION_KEYS.REQUIRED })
  .max(EMAIL_MAX_LENGTH, { message: VALIDATION_KEYS.EMAIL_INVALID })
  .pipe(z.email({ message: VALIDATION_KEYS.EMAIL_INVALID }))

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, { message: VALIDATION_KEYS.REQUIRED }),
  rememberMe: z.boolean(),
})

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(1, { message: VALIDATION_KEYS.REQUIRED })
      .max(FULL_NAME_MAX_LENGTH, { message: VALIDATION_KEYS.FULL_NAME_TOO_LONG }),
    email: emailSchema,
    password: z
      .string()
      .min(1, { message: VALIDATION_KEYS.REQUIRED })
      .min(PASSWORD_MIN_LENGTH, { message: VALIDATION_KEYS.PASSWORD_MIN })
      .regex(PASSWORD_PATTERN, { message: VALIDATION_KEYS.PASSWORD_PATTERN }),
    confirmPassword: z.string().min(1, { message: VALIDATION_KEYS.REQUIRED }),
    acceptTerms: z.boolean().refine((accepted) => accepted, {
      message: VALIDATION_KEYS.TERMS_REQUIRED,
    }),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ['confirmPassword'],
    message: VALIDATION_KEYS.PASSWORD_MISMATCH,
  })

export type LoginFormValues = z.infer<typeof loginSchema>
export type RegisterFormValues = z.infer<typeof registerSchema>

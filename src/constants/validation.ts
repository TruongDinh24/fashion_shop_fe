export const EMAIL_MAX_LENGTH = 254
export const PASSWORD_MIN_LENGTH = 8
export const FULL_NAME_MAX_LENGTH = 100

export const PASSWORD_PATTERN = /^(?=.*[A-Za-z])(?=.*\d).+$/

/** Checkout shipping limits; must match `POST /orders`. */
export const SHIPPING_LIMITS = {
  RECIPIENT_NAME_MAX: 100,
  /** Raw input before separators are stripped. */
  PHONE_MAX: 20,
  ADDRESS_LINE_MAX: 255,
  AREA_NAME_MAX: 100,
  NOTE_MAX: 500,
} as const

/** Vietnamese number: 0, 84 or +84, then 9 digits starting with 2, 3, 5, 7, 8 or 9. */
export const PHONE_VN_PATTERN = /^(0|84|\+84)[235789]\d{8}$/
/** Spaces, dots and dashes people type inside phone numbers; removed before validation. */
export const PHONE_SEPARATOR_PATTERN = /[\s.-]/g
export const PHONE_SEPARATOR_REPLACEMENT = ''

export const VALIDATION_KEYS = {
  REQUIRED: 'validation.required',
  EMAIL_INVALID: 'validation.emailInvalid',
  FULL_NAME_TOO_LONG: 'validation.fullNameTooLong',
  PASSWORD_MIN: 'validation.passwordMin',
  PASSWORD_PATTERN: 'validation.passwordPattern',
  PASSWORD_MISMATCH: 'validation.passwordMismatch',
  TERMS_REQUIRED: 'validation.termsRequired',
  PHONE_INVALID: 'validation.phoneInvalid',
  TOO_LONG: 'validation.tooLong',
  INVALID: 'validation.invalid',
} as const

export type ValidationKey = (typeof VALIDATION_KEYS)[keyof typeof VALIDATION_KEYS]

/**
 * A schema message can carry one numeric parameter: `validation.tooLong|100`. Zod messages are
 * plain strings, so the limit travels with the key and is passed to `t` as `{{max}}`.
 */
export const VALIDATION_PARAM_SEPARATOR = '|'

/** Zod issue code the server reports for a string over its max length. */
export const SERVER_TOO_BIG_CODE = 'too_big'

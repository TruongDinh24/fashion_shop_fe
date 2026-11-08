export const EMAIL_MAX_LENGTH = 254
export const PASSWORD_MIN_LENGTH = 8

export const PASSWORD_PATTERN = /^(?=.*[A-Za-z])(?=.*\d).+$/

export const VALIDATION_KEYS = {
  REQUIRED: 'validation.required',
  EMAIL_INVALID: 'validation.emailInvalid',
  PASSWORD_MIN: 'validation.passwordMin',
  PASSWORD_PATTERN: 'validation.passwordPattern',
  PASSWORD_MISMATCH: 'validation.passwordMismatch',
  TERMS_REQUIRED: 'validation.termsRequired',
} as const

export type ValidationKey = (typeof VALIDATION_KEYS)[keyof typeof VALIDATION_KEYS]

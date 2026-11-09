export const AUTH_ERROR_KEYS = {
  GENERIC: 'auth.errors.generic',
  INVALID_CREDENTIALS: 'auth.errors.invalidCredentials',
  EMAIL_EXISTS: 'auth.errors.emailExists',
} as const

export type AuthErrorKey = (typeof AUTH_ERROR_KEYS)[keyof typeof AUTH_ERROR_KEYS]

export const USER_ROLES = {
  ADMIN: 'admin',
  CUSTOMER: 'customer',
} as const

export const AUTH_SESSION_STORAGE_KEY = 'fashionshop.session'

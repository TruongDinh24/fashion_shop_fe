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

/** The login/register dialog is driven by `?auth=login|register`, so it survives a reload. */
export const AUTH_DIALOG_PARAM = 'auth'

export const AUTH_DIALOG_MODES = {
  LOGIN: 'login',
  REGISTER: 'register',
} as const

export type AuthDialogMode = (typeof AUTH_DIALOG_MODES)[keyof typeof AUTH_DIALOG_MODES]

export function isAuthDialogMode(value: string | null): value is AuthDialogMode {
  return value === AUTH_DIALOG_MODES.LOGIN || value === AUTH_DIALOG_MODES.REGISTER
}

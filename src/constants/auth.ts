export const AUTH_ERROR_KEYS = {
  GENERIC: 'auth.errors.generic',
  INVALID_CREDENTIALS: 'auth.errors.invalidCredentials',
  EMAIL_EXISTS: 'auth.errors.emailExists',
} as const

export type AuthErrorKey = (typeof AUTH_ERROR_KEYS)[keyof typeof AUTH_ERROR_KEYS]

/** Mock backend only. Remove together with the mock in authApi once the real API exists. */
export const MOCK_API_DELAY_MS = 600

export const MOCK_DEMO_ACCOUNT = {
  email: 'demo@example.com',
  password: 'Demo1234',
} as const

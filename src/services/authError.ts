import { AUTH_ERROR_KEYS, type AuthErrorKey } from '@/constants/auth'

export class AuthError extends Error {
  readonly messageKey: AuthErrorKey

  constructor(messageKey: AuthErrorKey) {
    super(messageKey)
    this.name = 'AuthError'
    this.messageKey = messageKey
  }
}

export function getAuthErrorKey(error: Error | null): AuthErrorKey {
  return error instanceof AuthError ? error.messageKey : AUTH_ERROR_KEYS.GENERIC
}

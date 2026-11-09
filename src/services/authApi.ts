import { API_ENDPOINTS, API_ERROR_CODES, HTTP_METHODS } from '@/constants/api'
import { AUTH_ERROR_KEYS, type AuthErrorKey } from '@/constants/auth'
import { ApiError, apiRequest } from '@/lib/apiClient'
import { authSessionSchema } from '@/schemas/authResponse'
import type { AuthSession, LoginPayload, RegisterPayload } from '@/types/auth'
import { AuthError } from './authError'

/** Emails are matched case-insensitively and ignoring surrounding whitespace. */
function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

function toAuthErrorKey(error: ApiError): AuthErrorKey {
  switch (error.code) {
    case API_ERROR_CODES.INVALID_CREDENTIALS:
      return AUTH_ERROR_KEYS.INVALID_CREDENTIALS
    case API_ERROR_CODES.EMAIL_ALREADY_EXISTS:
      return AUTH_ERROR_KEYS.EMAIL_EXISTS
    default:
      return AUTH_ERROR_KEYS.GENERIC
  }
}

async function requestSession(path: string, body: object): Promise<AuthSession> {
  try {
    return await apiRequest(HTTP_METHODS.POST, path, authSessionSchema, { body })
  } catch (error: unknown) {
    throw error instanceof ApiError ? new AuthError(toAuthErrorKey(error)) : error
  }
}

/** `rememberMe` is not sent: the session lives in sessionStorage (cleared when the tab closes). */
export function login(payload: LoginPayload): Promise<AuthSession> {
  return requestSession(API_ENDPOINTS.AUTH_LOGIN, {
    email: normalizeEmail(payload.email),
    password: payload.password,
  })
}

export function register(payload: RegisterPayload): Promise<AuthSession> {
  return requestSession(API_ENDPOINTS.AUTH_REGISTER, {
    email: normalizeEmail(payload.email),
    password: payload.password,
    fullName: payload.fullName.trim(),
  })
}

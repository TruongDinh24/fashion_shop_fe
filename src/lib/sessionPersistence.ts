import { z } from 'zod'
import { AUTH_SESSION_STORAGE_KEY, USER_ROLES } from '@/constants/auth'
import type { AuthSession } from '@/types/auth'

const storedSessionSchema = z.object({
  accessToken: z.string().min(1),
  user: z.object({
    id: z.string(),
    email: z.string(),
    fullName: z.string(),
    role: z.enum([USER_ROLES.ADMIN, USER_ROLES.CUSTOMER]),
    createdAt: z.string(),
  }),
})

/** Storage can throw (private mode, blocked site data): every access is guarded. */
export function loadStoredSession(): AuthSession | null {
  try {
    const raw = window.sessionStorage.getItem(AUTH_SESSION_STORAGE_KEY)
    if (raw === null) {
      return null
    }
    const parsed = storedSessionSchema.safeParse(JSON.parse(raw))
    return parsed.success ? parsed.data : null
  } catch {
    return null
  }
}

export function saveStoredSession(session: AuthSession): void {
  try {
    window.sessionStorage.setItem(AUTH_SESSION_STORAGE_KEY, JSON.stringify(session))
  } catch {
    // Persistence is a convenience; the in-memory session still works.
  }
}

export function removeStoredSession(): void {
  try {
    window.sessionStorage.removeItem(AUTH_SESSION_STORAGE_KEY)
  } catch {
    // Nothing to clean up when storage is unavailable.
  }
}

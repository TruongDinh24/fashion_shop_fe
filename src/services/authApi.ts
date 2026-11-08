import { AUTH_ERROR_KEYS, MOCK_API_DELAY_MS, MOCK_DEMO_ACCOUNT } from '@/constants/auth'
import type { AuthSession, AuthUser, LoginPayload, RegisterPayload } from '@/types/auth'
import { AuthError } from './authError'

/**
 * MOCK implementation. Public signatures (login/register) are the contract the
 * real HTTP client must keep: swap the bodies, leave callers untouched.
 * Passwords are stored in plain text in memory purely for this mock.
 */
interface MockUserRecord {
  user: AuthUser
  password: string
}

const mockUsers = new Map<string, MockUserRecord>([
  [
    MOCK_DEMO_ACCOUNT.email,
    {
      user: { id: 'mock-demo-user', email: MOCK_DEMO_ACCOUNT.email },
      password: MOCK_DEMO_ACCOUNT.password,
    },
  ],
])

/** Emails are matched case-insensitively and ignoring surrounding whitespace. */
function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

function simulateLatency(): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, MOCK_API_DELAY_MS)
  })
}

export async function login(payload: LoginPayload): Promise<AuthSession> {
  await simulateLatency()

  const record = mockUsers.get(normalizeEmail(payload.email))
  if (!record || record.password !== payload.password) {
    throw new AuthError(AUTH_ERROR_KEYS.INVALID_CREDENTIALS)
  }

  return { user: record.user }
}

export async function register(payload: RegisterPayload): Promise<AuthSession> {
  await simulateLatency()

  const key = normalizeEmail(payload.email)
  if (mockUsers.has(key)) {
    throw new AuthError(AUTH_ERROR_KEYS.EMAIL_EXISTS)
  }

  const user: AuthUser = { id: crypto.randomUUID(), email: key }
  mockUsers.set(key, { user, password: payload.password })

  return { user }
}

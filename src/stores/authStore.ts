import { create } from 'zustand'
import { USER_ROLES } from '@/constants/auth'
import { queryClient } from '@/lib/queryClient'
import {
  loadStoredSession,
  removeStoredSession,
  saveStoredSession,
} from '@/lib/sessionPersistence'
import type { AuthSession, AuthUser } from '@/types/auth'

interface AuthState {
  user: AuthUser | null
  accessToken: string | null
  setSession: (session: AuthSession) => void
  /** Session ended by the system (401 / expired): guards send the user to the login dialog. */
  clearSession: () => void
  /** Session ended on purpose: guards send the user home instead of asking to log in again. */
  logout: () => void
  /** True after `logout` until the next login. */
  signedOutByUser: boolean
  /** The server answered 403: keep the token but stop showing admin screens. */
  revokeAdminRole: () => void
}

const initialSession = loadStoredSession()

function dropStoredSession(): void {
  removeStoredSession()
  // Cached admin data must not outlive the session it was fetched for.
  queryClient.clear()
}

/**
 * The session lives in sessionStorage so a reload keeps the admin signed in, while closing
 * the tab drops the token. The server re-checks the role on every call, so the stored role
 * only decides which screens to show.
 */
export const useAuthStore = create<AuthState>()((set, get) => ({
  user: initialSession?.user ?? null,
  accessToken: initialSession?.accessToken ?? null,
  signedOutByUser: false,
  setSession: (session) => {
    saveStoredSession(session)
    set({ user: session.user, accessToken: session.accessToken, signedOutByUser: false })
  },
  clearSession: () => {
    dropStoredSession()
    set({ user: null, accessToken: null })
  },
  logout: () => {
    dropStoredSession()
    set({ user: null, accessToken: null, signedOutByUser: true })
  },
  revokeAdminRole: () => {
    const { user, accessToken } = get()
    if (user === null || accessToken === null || user.role !== USER_ROLES.ADMIN) {
      return
    }
    const session: AuthSession = { user: { ...user, role: USER_ROLES.CUSTOMER }, accessToken }
    saveStoredSession(session)
    queryClient.clear()
    set({ user: session.user })
  },
}))

export const selectIsAuthenticated = (state: AuthState): boolean =>
  state.user !== null && state.accessToken !== null

export const selectIsAdmin = (state: AuthState): boolean =>
  selectIsAuthenticated(state) && state.user?.role === USER_ROLES.ADMIN

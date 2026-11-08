import { create } from 'zustand'
import type { AuthSession, AuthUser } from '@/types/auth'

interface AuthState {
  user: AuthUser | null
  setSession: (session: AuthSession) => void
  clearSession: () => void
}

/**
 * Not persisted on purpose: token storage strategy (httpOnly cookie vs other)
 * depends on the real API and must be decided with the backend.
 */
export const useAuthStore = create<AuthState>()((set) => ({
  user: null,
  setSession: (session) => set({ user: session.user }),
  clearSession: () => set({ user: null }),
}))

export const selectIsAuthenticated = (state: AuthState): boolean => state.user !== null

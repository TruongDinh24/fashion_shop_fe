import type { USER_ROLES } from '@/constants/auth'

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES]

export interface AuthUser {
  id: string
  email: string
  fullName: string
  role: UserRole
  createdAt: string
}

export interface LoginPayload {
  email: string
  password: string
  rememberMe: boolean
}

export interface RegisterPayload {
  email: string
  password: string
  fullName: string
}

export interface AuthSession {
  user: AuthUser
  accessToken: string
}

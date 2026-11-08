export interface AuthUser {
  id: string
  email: string
}

export interface LoginPayload {
  email: string
  password: string
  rememberMe: boolean
}

export interface RegisterPayload {
  email: string
  password: string
}

export interface AuthSession {
  user: AuthUser
}

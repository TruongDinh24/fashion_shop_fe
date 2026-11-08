import { useMutation, type UseMutationResult } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { login } from '@/services/authApi'
import { useAuthStore } from '@/stores/authStore'
import type { AuthSession, LoginPayload } from '@/types/auth'

export function useLogin(): UseMutationResult<AuthSession, Error, LoginPayload> {
  const navigate = useNavigate()
  const setSession = useAuthStore((state) => state.setSession)

  return useMutation<AuthSession, Error, LoginPayload>({
    mutationFn: login,
    onSuccess: (session) => {
      setSession(session)
      void navigate(ROUTES.HOME)
    },
  })
}

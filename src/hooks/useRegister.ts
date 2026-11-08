import { useMutation, type UseMutationResult } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { register } from '@/services/authApi'
import { useAuthStore } from '@/stores/authStore'
import type { AuthSession, RegisterPayload } from '@/types/auth'

export function useRegister(): UseMutationResult<AuthSession, Error, RegisterPayload> {
  const navigate = useNavigate()
  const setSession = useAuthStore((state) => state.setSession)

  return useMutation<AuthSession, Error, RegisterPayload>({
    mutationFn: register,
    onSuccess: (session) => {
      setSession(session)
      void navigate(ROUTES.HOME)
    },
  })
}

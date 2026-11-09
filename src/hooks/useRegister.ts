import { useMutation, type UseMutationResult } from '@tanstack/react-query'
import { useAuthDialog } from '@/hooks/useAuthDialog'
import { register } from '@/services/authApi'
import { useAuthStore } from '@/stores/authStore'
import type { AuthSession, RegisterPayload } from '@/types/auth'

export function useRegister(): UseMutationResult<AuthSession, Error, RegisterPayload> {
  const { close } = useAuthDialog()
  const setSession = useAuthStore((state) => state.setSession)

  return useMutation<AuthSession, Error, RegisterPayload>({
    mutationFn: register,
    onSuccess: (session) => {
      setSession(session)
      close()
    },
  })
}

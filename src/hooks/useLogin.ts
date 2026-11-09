import { useMutation, type UseMutationResult } from '@tanstack/react-query'
import { useLocation, useNavigate } from 'react-router'
import { useAuthDialog } from '@/hooks/useAuthDialog'
import { readReturnPath } from '@/lib/authRedirect'
import { login } from '@/services/authApi'
import { useAuthStore } from '@/stores/authStore'
import type { AuthSession, LoginPayload } from '@/types/auth'

export function useLogin(): UseMutationResult<AuthSession, Error, LoginPayload> {
  const navigate = useNavigate()
  const location = useLocation()
  const { close } = useAuthDialog()
  const setSession = useAuthStore((state) => state.setSession)

  return useMutation<AuthSession, Error, LoginPayload>({
    mutationFn: login,
    onSuccess: (session) => {
      setSession(session)
      // Sent here by a guarded page (e.g. admin): go back to it. Otherwise stay where you were.
      const returnPath = readReturnPath(location.state)
      if (returnPath) {
        void navigate(returnPath, { replace: true })
        return
      }
      close()
    },
  })
}

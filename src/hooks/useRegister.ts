import { useMutation, type UseMutationResult } from '@tanstack/react-query'
import { useLocation, useNavigate } from 'react-router'
import { useAuthDialog } from '@/hooks/useAuthDialog'
import { readReturnPath } from '@/lib/authRedirect'
import { register } from '@/services/authApi'
import { useAuthStore } from '@/stores/authStore'
import type { AuthSession, RegisterPayload } from '@/types/auth'

export function useRegister(): UseMutationResult<AuthSession, Error, RegisterPayload> {
  const navigate = useNavigate()
  const location = useLocation()
  const { close } = useAuthDialog()
  const setSession = useAuthStore((state) => state.setSession)

  return useMutation<AuthSession, Error, RegisterPayload>({
    mutationFn: register,
    onSuccess: (session) => {
      setSession(session)
      // Sent here by a guarded page (e.g. checkout): go back to it. Otherwise stay where you were.
      const returnPath = readReturnPath(location.state)
      if (returnPath) {
        void navigate(returnPath, { replace: true })
        return
      }
      close()
    },
  })
}

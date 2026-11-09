import { useCallback } from 'react'
import { useLocation, useSearchParams } from 'react-router'
import { AUTH_DIALOG_PARAM, isAuthDialogMode, type AuthDialogMode } from '@/constants/auth'

interface UseAuthDialogResult {
  /** The open tab, or null when the dialog is closed. */
  mode: AuthDialogMode | null
  open: (mode: AuthDialogMode) => void
  close: () => void
}

/**
 * Open state lives in the URL (`?auth=`). History state is carried over on every change so the
 * `from` path set by the admin guard is not lost when the user switches tabs.
 */
export function useAuthDialog(): UseAuthDialogResult {
  const [searchParams, setSearchParams] = useSearchParams()
  const location = useLocation()
  const raw = searchParams.get(AUTH_DIALOG_PARAM)
  const mode = isAuthDialogMode(raw) ? raw : null

  const open = useCallback(
    (next: AuthDialogMode) => {
      setSearchParams(
        (previous) => {
          const params = new URLSearchParams(previous)
          params.set(AUTH_DIALOG_PARAM, next)
          return params
        },
        { replace: true, state: location.state },
      )
    },
    [setSearchParams, location.state],
  )

  const close = useCallback(() => {
    setSearchParams(
      (previous) => {
        const params = new URLSearchParams(previous)
        params.delete(AUTH_DIALOG_PARAM)
        return params
      },
      { replace: true, state: location.state },
    )
  }, [setSearchParams, location.state])

  return { mode, open, close }
}

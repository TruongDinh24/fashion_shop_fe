import { Navigate, Outlet, useLocation } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { loginDialogTarget } from '@/lib/authRedirect'
import { selectIsAdmin, selectIsAuthenticated, useAuthStore } from '@/stores/authStore'

/**
 * UI-level gate only: the server re-checks the admin role on every request, so a stale
 * stored role can show a screen but never grants data.
 */
export function RequireAdmin() {
  const location = useLocation()
  const isAuthenticated = useAuthStore(selectIsAuthenticated)
  const isAdmin = useAuthStore(selectIsAdmin)

  const signedOutByUser = useAuthStore((state) => state.signedOutByUser)

  if (!isAuthenticated) {
    if (signedOutByUser) {
      return <Navigate to={ROUTES.HOME} replace />
    }
    return (
      <Navigate
        to={loginDialogTarget()}
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    )
  }
  if (!isAdmin) {
    return <Navigate to={ROUTES.FORBIDDEN} replace />
  }
  return <Outlet />
}

import { Navigate, Outlet, useLocation } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { selectIsAdmin, selectIsAuthenticated, useAuthStore } from '@/stores/authStore'

/**
 * UI-level gate only: the server re-checks the admin role on every request, so a stale
 * stored role can show a screen but never grants data.
 */
export function RequireAdmin() {
  const location = useLocation()
  const isAuthenticated = useAuthStore(selectIsAuthenticated)
  const isAdmin = useAuthStore(selectIsAdmin)

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location.pathname }} />
  }
  if (!isAdmin) {
    return <Navigate to={ROUTES.FORBIDDEN} replace />
  }
  return <Outlet />
}

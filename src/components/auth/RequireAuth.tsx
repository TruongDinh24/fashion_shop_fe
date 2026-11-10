import { useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { loginDialogTarget } from '@/lib/authRedirect'
import { selectIsAuthenticated, useAuthStore } from '@/stores/authStore'

/**
 * Shopper pages that need a session (checkout, order history). A signed-out visitor is sent to
 * the login dialog and brought back here afterwards. Only a deliberate logout made while one of
 * these pages is open goes home instead, so the user is not asked to log back in right away.
 * The server re-checks the token on every call, so this gate only decides what to render.
 */
export function RequireAuth() {
  const location = useLocation()
  const isAuthenticated = useAuthStore(selectIsAuthenticated)
  const signedOutByUser = useAuthStore((state) => state.signedOutByUser)
  // Whether a session existed while this guard was mounted. A guard mounted after a logout
  // (e.g. "Place order" clicked later) starts false and asks to log in.
  const [hadSession, setHadSession] = useState(isAuthenticated)

  if (isAuthenticated) {
    if (!hadSession) {
      // State adjusted during render (React's documented pattern): no extra effect pass.
      setHadSession(true)
    }
    return <Outlet />
  }
  if (signedOutByUser && hadSession) {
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

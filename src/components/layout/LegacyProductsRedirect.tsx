import { Navigate, useLocation } from 'react-router'
import { ROUTES } from '@/constants/routes'

/** The catalog now lives at `/`; old `/products?...` links keep their filters. */
export function LegacyProductsRedirect() {
  const { search } = useLocation()
  return <Navigate to={{ pathname: ROUTES.HOME, search }} replace />
}

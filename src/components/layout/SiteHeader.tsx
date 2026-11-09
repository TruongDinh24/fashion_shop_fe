import { Link, NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher'
import { buttonVariants } from '@/components/ui/button'
import { ADMIN_ROUTES, ROUTES } from '@/constants/routes'
import { cn } from '@/lib/utils'
import { selectIsAdmin, selectIsAuthenticated, useAuthStore } from '@/stores/authStore'

export function SiteHeader() {
  const { t } = useTranslation()
  const user = useAuthStore((state) => state.user)
  const isAuthenticated = useAuthStore(selectIsAuthenticated)
  const isAdmin = useAuthStore(selectIsAdmin)

  return (
    <header
      data-testid="site-header"
      className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:gap-8 sm:px-6">
        <Link
          to={ROUTES.HOME}
          data-testid="site-logo"
          className="font-heading text-3xl font-bold uppercase leading-none tracking-tight"
        >
          {t('common.appName')}
        </Link>

        <nav className="flex flex-1 items-center gap-6">
          <NavLink
            to={ROUTES.PRODUCTS}
            data-testid="nav-products"
            className={({ isActive }) =>
              cn(
                'text-sm font-semibold uppercase tracking-wider underline-offset-8 decoration-2 decoration-accent hover:underline',
                isActive && 'underline',
              )
            }
          >
            {t('common.nav.products')}
          </NavLink>
          {isAdmin ? (
            <NavLink
              to={ADMIN_ROUTES.PRODUCTS}
              data-testid="nav-admin"
              className="text-sm font-semibold uppercase tracking-wider underline-offset-8 decoration-2 decoration-accent hover:underline"
            >
              {t('admin.nav.title')}
            </NavLink>
          ) : null}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          {isAuthenticated && user ? (
            <span data-testid="header-email" className="hidden text-sm font-medium sm:inline">
              {user.email}
            </span>
          ) : (
            <>
              <Link
                to={ROUTES.LOGIN}
                data-testid="header-login"
                className={buttonVariants({ variant: 'ghost', size: 'lg' })}
              >
                {t('common.nav.login')}
              </Link>
              <Link
                to={ROUTES.REGISTER}
                data-testid="header-register"
                className={cn(buttonVariants({ size: 'lg' }), 'hidden sm:inline-flex')}
              >
                {t('common.nav.register')}
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

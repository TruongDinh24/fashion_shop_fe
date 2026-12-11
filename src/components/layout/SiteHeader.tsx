import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { CartButton } from '@/components/cart/CartButton'
import { UserMenu } from '@/components/layout/UserMenu'
import { Button } from '@/components/ui/button'
import { AUTH_DIALOG_MODES } from '@/constants/auth'
import { ROUTES } from '@/constants/routes'
import { useAuthDialog } from '@/hooks/useAuthDialog'
import { selectIsAuthenticated, useAuthStore } from '@/stores/authStore'

export function SiteHeader() {
  const { t } = useTranslation()
  const user = useAuthStore((state) => state.user)
  const isAuthenticated = useAuthStore(selectIsAuthenticated)
  const { open } = useAuthDialog()

  return (
    <header
      data-testid="site-header"
      className="sticky top-0 z-30 border-b border-white/10 bg-ink/95 text-ink-foreground backdrop-blur"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:gap-8 sm:px-6">
        <Link
          to={ROUTES.HOME}
          data-testid="site-logo"
          className="flex items-center gap-2 font-heading text-3xl font-bold uppercase leading-none tracking-tight"
        >
          <span aria-hidden className="h-6 w-1.5 -skew-x-12 bg-accent" />
          {t('common.appName')}
        </Link>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <CartButton />
          {isAuthenticated && user ? (
            <UserMenu user={user} />
          ) : (
            <Button
              size="lg"
              className="bg-accent font-semibold text-accent-foreground hover:bg-accent/85"
              data-testid="header-auth"
              onClick={() => open(AUTH_DIALOG_MODES.LOGIN)}
            >
              <span className="sm:hidden">{t('common.nav.login')}</span>
              <span className="hidden sm:inline">{t('common.nav.loginOrRegister')}</span>
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}

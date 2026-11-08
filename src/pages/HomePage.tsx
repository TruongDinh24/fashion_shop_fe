import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher'
import { buttonVariants } from '@/components/ui/button'
import { ROUTES } from '@/constants/routes'
import { selectIsAuthenticated, useAuthStore } from '@/stores/authStore'

export default function HomePage() {
  const { t } = useTranslation()
  const user = useAuthStore((state) => state.user)
  const isAuthenticated = useAuthStore(selectIsAuthenticated)

  return (
    <main
      data-testid="home-page"
      className="mx-auto flex min-h-svh max-w-3xl flex-col items-center justify-center gap-6 px-6 text-center"
    >
      <LanguageSwitcher />
      <h1 className="font-heading text-7xl font-bold uppercase leading-[1.1]">{t('common.appName')}</h1>
      <p className="text-muted-foreground">
        {isAuthenticated && user ? user.email : t('home.subtitle')}
      </p>
      <Link
        to={ROUTES.PRODUCTS}
        data-testid="nav-products"
        className={buttonVariants({ size: 'lg', className: 'px-6' })}
      >
        {t('home.shopNow')}
      </Link>
      {isAuthenticated ? null : (
        <nav className="flex gap-3">
          <Link to={ROUTES.LOGIN} data-testid="nav-login" className={buttonVariants()}>
            {t('common.nav.login')}
          </Link>
          <Link
            to={ROUTES.REGISTER}
            data-testid="nav-register"
            className={buttonVariants({ variant: 'outline' })}
          >
            {t('common.nav.register')}
          </Link>
        </nav>
      )}
    </main>
  )
}

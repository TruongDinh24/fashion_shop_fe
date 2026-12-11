import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { FOOTER_LINKS } from '@/constants/home'
import { ROUTES } from '@/constants/routes'

export function SiteFooter() {
  const { t } = useTranslation()

  return (
    <footer data-testid="site-footer" className="mt-12 bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:flex-row sm:justify-between sm:px-6">
        <div className="flex flex-col gap-2">
          <Link
            to={ROUTES.HOME}
            className="font-heading text-3xl font-bold uppercase leading-none tracking-tight"
          >
            {t('common.appName')}
          </Link>
          <p className="max-w-xs text-sm text-ink-muted">{t('home.footer.tagline')}</p>
        </div>
        <nav aria-label={t('home.footer.links')} className="flex flex-col gap-2 text-sm">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="w-fit text-ink-muted underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              {t(link.labelKey)}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-4 text-xs text-ink-muted sm:px-6">
          {t('home.footer.copyright', { year: new Date().getFullYear() })}
        </p>
      </div>
    </footer>
  )
}

import { RotateCcw, Tag, Truck } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher'
import { ROUTES } from '@/constants/routes'

const HERO_BENEFITS = [
  { key: 'shipping', icon: Truck },
  { key: 'returns', icon: RotateCcw },
  { key: 'member', icon: Tag },
] as const

interface AuthLayoutProps {
  testId: string
  children: ReactNode
}

export function AuthLayout({ testId, children }: AuthLayoutProps) {
  const { t } = useTranslation()

  return (
    <div className="grid min-h-svh lg:grid-cols-2" data-testid={testId}>
      <aside
        data-testid="auth-hero"
        className="relative hidden flex-col justify-between overflow-hidden bg-primary p-12 text-primary-foreground lg:flex"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(60%_50%_at_20%_15%,var(--accent),transparent)] opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(50%_40%_at_85%_90%,var(--accent),transparent)] opacity-20"
        />
        <Link
          to={ROUTES.HOME}
          className="relative font-heading text-3xl font-bold uppercase tracking-wider"
        >
          {t('common.appName')}
        </Link>
        <div className="relative max-w-md space-y-6">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">
            {t('auth.hero.eyebrow')}
          </p>
          <blockquote className="font-heading text-6xl font-bold uppercase leading-[1.1]">
            {t('auth.hero.quote')}
          </blockquote>
          <ul data-testid="auth-hero-benefits" className="space-y-3 text-sm text-primary-foreground/80">
            {HERO_BENEFITS.map(({ key, icon: Icon }) => (
              <li key={key} className="flex items-center gap-3">
                <Icon aria-hidden="true" className="size-4 text-accent" />
                {t(`auth.hero.benefits.${key}`)}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <main className="flex flex-col px-6 py-6 sm:px-12">
        <div className="flex items-center justify-between lg:justify-end">
          <Link to={ROUTES.HOME} className="font-heading text-2xl font-bold uppercase tracking-wider lg:hidden">
            {t('common.appName')}
          </Link>
          <LanguageSwitcher />
        </div>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          {children}
        </div>
      </main>
    </div>
  )
}

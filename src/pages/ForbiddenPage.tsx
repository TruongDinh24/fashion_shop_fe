import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { buttonVariants } from '@/components/ui/button'
import { ROUTES } from '@/constants/routes'

export default function ForbiddenPage() {
  const { t } = useTranslation()

  return (
    <section
      data-testid="forbidden-page"
      className="mx-auto flex max-w-md flex-col items-center gap-4 py-20 text-center"
    >
      <h1 className="font-heading text-5xl font-bold uppercase leading-none tracking-tight">
        {t('admin.forbidden.title')}
      </h1>
      <p className="text-muted-foreground">{t('admin.forbidden.description')}</p>
      <Link
        to={ROUTES.HOME}
        data-testid="forbidden-home"
        className={buttonVariants({ size: 'lg' })}
      >
        {t('admin.forbidden.action')}
      </Link>
    </section>
  )
}

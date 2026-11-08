import { useTranslation } from 'react-i18next'
import { SUPPORTED_LANGUAGES } from '@/constants/i18n'
import { cn } from '@/lib/utils'

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation()

  return (
    <div
      role="group"
      aria-label={t('common.language')}
      data-testid="language-switcher"
      className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-1"
    >
      {SUPPORTED_LANGUAGES.map((language) => {
        const isActive = i18n.resolvedLanguage === language

        return (
          <button
            key={language}
            type="button"
            aria-pressed={isActive}
            title={t(`common.languageNames.${language}`)}
            data-testid={`language-switcher-${language}`}
            onClick={() => void i18n.changeLanguage(language)}
            className={cn(
              'rounded-full px-3 py-1 text-xs font-medium uppercase tracking-wider transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
              isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {language}
          </button>
        )
      })}
    </div>
  )
}

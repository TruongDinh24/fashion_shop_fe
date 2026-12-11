import { ArrowDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { PRODUCT_SECTION_ID } from '@/constants/home'

function scrollToProducts() {
  document.getElementById(PRODUCT_SECTION_ID)?.scrollIntoView({ behavior: 'smooth' })
}

/** Dark landing banner: oversized heading, one orange slanted block, one call to action. */
export function HeroBanner() {
  const { t } = useTranslation()

  return (
    <section
      data-testid="hero-banner"
      className="relative isolate overflow-hidden rounded-2xl bg-ink text-ink-foreground"
    >
      <div
        aria-hidden
        className="clip-slant absolute top-0 right-0 -z-10 h-10 w-1/2 bg-accent sm:inset-y-0 sm:h-auto sm:w-2/5"
      />
      <div className="flex min-h-72 flex-col justify-end gap-6 px-6 py-10 sm:min-h-96 sm:px-12 sm:py-14">
        <h1 className="max-w-2xl text-balance font-heading text-6xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-8xl">
          {t('home.hero.title')}
        </h1>
        <p className="max-w-md text-base text-ink-muted sm:text-lg">
          {t('home.hero.description')}
        </p>
        <div>
          <Button
            size="lg"
            data-testid="hero-cta"
            onClick={scrollToProducts}
            className="h-12 gap-2 bg-accent px-6 text-base font-semibold text-accent-foreground hover:bg-accent/85"
          >
            {t('home.hero.cta')}
            <ArrowDown aria-hidden />
          </Button>
        </div>
      </div>
    </section>
  )
}

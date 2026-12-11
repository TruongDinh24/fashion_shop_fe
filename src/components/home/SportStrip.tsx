import { useTranslation } from 'react-i18next'
import { SPORT_STRIP_MAX_ITEMS } from '@/constants/home'
import { cn } from '@/lib/utils'

interface SportOption {
  name: string
  slug: string
}

interface SportStripProps {
  sports: readonly SportOption[] | undefined
  selected: string
  /** Called with a sport slug, or an empty string for "all". */
  onSelect: (slug: string) => void
}

const CHIP_BASE =
  'shrink-0 rounded-full border px-4 py-2 text-sm font-semibold outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50'
const CHIP_IDLE = 'border-border bg-card hover:border-foreground'
const CHIP_ACTIVE = 'border-ink bg-ink text-ink-foreground'

/** Horizontal quick filter by sport, driven by the same `sport` URL filter as the sidebar. */
export function SportStrip({ sports, selected, onSelect }: SportStripProps) {
  const { t } = useTranslation()
  const items = (sports ?? []).slice(0, SPORT_STRIP_MAX_ITEMS)

  if (items.length === 0) {
    return null
  }

  return (
    <nav
      data-testid="sport-strip"
      aria-label={t('home.sportStrip.label')}
      className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
    >
      <button
        type="button"
        data-testid="sport-chip-all"
        aria-pressed={selected === ''}
        onClick={() => onSelect('')}
        className={cn(CHIP_BASE, selected === '' ? CHIP_ACTIVE : CHIP_IDLE)}
      >
        {t('home.sportStrip.all')}
      </button>
      {items.map((sport) => (
        <button
          key={sport.slug}
          type="button"
          data-testid={`sport-chip-${sport.slug}`}
          aria-pressed={selected === sport.slug}
          onClick={() => onSelect(sport.slug)}
          className={cn(CHIP_BASE, selected === sport.slug ? CHIP_ACTIVE : CHIP_IDLE)}
        >
          {sport.name}
        </button>
      ))}
    </nav>
  )
}

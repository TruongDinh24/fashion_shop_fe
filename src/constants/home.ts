import { ROUTES } from '@/constants/routes'

/** DOM id of the product section; the hero CTA scrolls here. */
export const PRODUCT_SECTION_ID = 'product-section'

/** Max sport chips shown in the strip below the hero. */
export const SPORT_STRIP_MAX_ITEMS = 8

/** Footer links: i18n key under `common.nav` plus the route it points to. */
export const FOOTER_LINKS = [
  { labelKey: 'common.nav.home', to: ROUTES.HOME },
  { labelKey: 'common.nav.myOrders', to: ROUTES.ORDERS },
] as const

/** Classes that recolor ghost buttons for the dark header surface. */
export const INK_GHOST_BUTTON_CLASSES =
  'text-ink-foreground hover:bg-white/10 hover:text-ink-foreground aria-expanded:bg-white/10 aria-expanded:text-ink-foreground'

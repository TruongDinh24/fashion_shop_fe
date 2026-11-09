export const PRODUCTS_PAGE_SIZE = 12
export const MAX_API_PAGE_SIZE = 100
export const SEARCH_DEBOUNCE_MS = 400
export const SEARCH_MAX_LENGTH = 100
export const FILTERS_STALE_TIME_MS = 30 * 60 * 1000

export const SORT_VALUES = ['newest', 'price_asc', 'price_desc'] as const
export type SortValue = (typeof SORT_VALUES)[number]
export const DEFAULT_SORT: SortValue = 'newest'

export const DEFAULT_PAGE = 1
/** Upper bound for the `page` URL param, so a hand-edited URL cannot send absurd values to the API. */
export const MAX_PAGE = 10000
export const SKELETON_CARD_COUNT = 8

/** URL search-param keys. Identical to the API query keys on purpose. */
export const FILTER_PARAM = {
  Q: 'q',
  CATEGORY: 'category',
  BRAND: 'brand',
  SPORT: 'sport',
  GENDER: 'gender',
  SIZE: 'size',
  COLOR: 'color',
  MIN_PRICE: 'minPrice',
  MAX_PRICE: 'maxPrice',
  SORT: 'sort',
  PAGE: 'page',
} as const

export const PRODUCT_IMAGE_ASPECT = 'aspect-[4/5]'
export const PRICE_INPUT_STEP = 10000
export const LOW_STOCK_THRESHOLD = 5

/**
 * Color/size on the product detail page are listed only, not pickable, until the cart exists.
 * Flip to `true` when add-to-cart ships: the selection hook and handlers are already wired.
 */
export const VARIANTS_SELECTABLE = false
export const VND_CURRENCY = 'VND'

export const QUERY_KEYS = {
  PRODUCTS: 'products',
  PRODUCT: 'product',
  CATALOG_FILTERS: 'catalog-filters',
} as const

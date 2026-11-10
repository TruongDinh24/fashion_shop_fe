import { QUERY_KEYS } from '@/constants/catalog'

const MS_PER_SECOND = 1000
const SECONDS_PER_MINUTE = 60

export const QUERY_STALE_TIME_MS = 5 * SECONDS_PER_MINUTE * MS_PER_SECOND
export const QUERY_RETRY_COUNT = 1

/**
 * Shopper-facing query prefixes. Admin edits change what the storefront shows, so admin
 * mutations invalidate these too (matters when an admin browses the shop in the same session).
 */
export const SHOPPER_QUERY_PREFIXES: readonly (readonly string[])[] = [
  [QUERY_KEYS.PRODUCTS],
  [QUERY_KEYS.PRODUCT],
  [QUERY_KEYS.CATALOG_FILTERS],
]

/**
 * The signed-in shopper's orders. Codes are case-insensitive on the server, so they are
 * upper-cased here to keep one cache entry per order.
 */
export const ORDER_QUERY_KEYS = {
  all: ['orders'] as const,
  lists: ['orders', 'list'] as const,
  list: (params: object) => ['orders', 'list', params] as const,
  detail: (code: string) => ['orders', 'detail', code.toUpperCase()] as const,
} as const

/**
 * Admin query keys. Mutations invalidate by prefix (`ADMIN_QUERY_KEYS.products.all`), so every
 * list/detail key of an entity must start with that entity's `all` key.
 */
export const ADMIN_QUERY_KEYS = {
  products: {
    all: ['admin', 'products'] as const,
    list: (params: object) => ['admin', 'products', 'list', params] as const,
    detail: (id: string) => ['admin', 'products', 'detail', id] as const,
  },
  brands: {
    all: ['admin', 'brands'] as const,
    list: () => ['admin', 'brands', 'list'] as const,
  },
  categories: {
    all: ['admin', 'categories'] as const,
    list: () => ['admin', 'categories', 'list'] as const,
  },
  sports: {
    all: ['admin', 'sports'] as const,
    list: () => ['admin', 'sports', 'list'] as const,
  },
  colors: {
    all: ['admin', 'colors'] as const,
    list: () => ['admin', 'colors', 'list'] as const,
  },
  options: {
    all: ['admin', 'catalog-options'] as const,
  },
  /** Codes are upper-cased like ORDER_QUERY_KEYS so one order has one cache entry. */
  orders: {
    all: ['admin', 'orders'] as const,
    lists: ['admin', 'orders', 'list'] as const,
    list: (params: object) => ['admin', 'orders', 'list', params] as const,
    detail: (code: string) => ['admin', 'orders', 'detail', code.toUpperCase()] as const,
  },
} as const

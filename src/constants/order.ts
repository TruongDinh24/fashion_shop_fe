/** Order lifecycle. Only an admin changes status; customers cannot cancel. */
export const ORDER_STATUSES = ['pending', 'confirmed', 'shipping', 'delivered', 'cancelled'] as const
export type OrderStatus = (typeof ORDER_STATUSES)[number]

export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  SHIPPING: 'shipping',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const satisfies Record<string, OrderStatus>

/** Happy path shown by the stepper. `cancelled` is rendered separately. */
export const ORDER_PROGRESS_STEPS: readonly OrderStatus[] = [
  ORDER_STATUS.PENDING,
  ORDER_STATUS.CONFIRMED,
  ORDER_STATUS.SHIPPING,
  ORDER_STATUS.DELIVERED,
]

/**
 * Allowed next statuses (orders-api-handoff.md section 3). The server enforces the same map and
 * answers 409 ORDER_STATUS_TRANSITION_INVALID on any other move. `delivered` and `cancelled` are terminal.
 */
export const ORDER_STATUS_TRANSITIONS = {
  pending: [ORDER_STATUS.CONFIRMED, ORDER_STATUS.CANCELLED],
  confirmed: [ORDER_STATUS.SHIPPING, ORDER_STATUS.CANCELLED],
  shipping: [ORDER_STATUS.DELIVERED],
  delivered: [],
  cancelled: [],
} as const satisfies Record<OrderStatus, readonly OrderStatus[]>

export function nextOrderStatuses(status: OrderStatus): readonly OrderStatus[] {
  return ORDER_STATUS_TRANSITIONS[status]
}

export const ORDER_STATUS_LABEL_KEYS = {
  pending: 'orders.status.pending',
  confirmed: 'orders.status.confirmed',
  shipping: 'orders.status.shipping',
  delivered: 'orders.status.delivered',
  cancelled: 'orders.status.cancelled',
} as const satisfies Record<OrderStatus, string>

/** Tailwind classes per status badge (black/white with orange for in-progress states). */
export const ORDER_STATUS_BADGE_CLASS = {
  pending: 'border-accent bg-accent/10 text-accent',
  confirmed: 'border-foreground bg-background text-foreground',
  shipping: 'border-foreground bg-foreground text-background',
  delivered: 'border-transparent bg-muted text-foreground',
  cancelled: 'border-destructive bg-destructive/10 text-destructive line-through',
} as const satisfies Record<OrderStatus, string>

/** Limits enforced by `POST /orders` (see orders-api-handoff.md). */
export const ORDER_LIMITS = {
  MIN_LINES: 1,
  MAX_LINES: 50,
  MIN_QUANTITY: 1,
  MAX_QUANTITY: 99,
} as const

/** Public order code, e.g. `FS251110-7KQ2XM` (checked after upper-casing). */
export const ORDER_CODE_PATTERN = /^FS\d{6}-[2-9A-HJ-NP-Z]{6}$/

export const ORDERS_PAGE_SIZE = 10

/** Search-param keys of the order history page; identical to the API query keys on purpose. */
export const ORDER_LIST_PARAM = {
  STATUS: 'status',
  PAGE: 'page',
  LIMIT: 'limit',
} as const

/** Error-detail `code` values sent by the order endpoints. */
export const ORDER_DETAIL_CODES = {
  ITEM_UNAVAILABLE: 'item_unavailable',
  INSUFFICIENT_STOCK: 'insufficient_stock',
} as const

/** Request-body field names that appear in error-detail paths (`items.2.quantity`). */
export const ORDER_BODY_FIELDS = {
  ITEMS: 'items',
  SKU: 'sku',
  QUANTITY: 'quantity',
} as const

/** Prefix the validator adds to body paths (`body.shipping.phone`). */
export const ORDER_BODY_PATH_PREFIX = 'body.'
export const PATH_SEPARATOR = '.'

/** Keys of the error-detail `context` objects. */
export const ORDER_CONTEXT_KEYS = {
  SKU: 'sku',
} as const

/** Punctuation between line facts (`Đen / L · SKU`) and quantity × price. */
export const META_SEPARATOR = ' · '
export const TIMES_SEPARATOR = ' × '

/** History-state flag set after a successful checkout, read by the order detail page. */
export const JUST_PLACED_STATE_KEY = 'justPlaced'

export const CHECKOUT_FEEDBACK_KINDS = {
  STOCK: 'stock',
  UNAVAILABLE: 'unavailable',
  ERROR: 'error',
} as const

export const ORDER_ERROR_KEYS = {
  GENERIC: 'checkout.errors.generic',
  NETWORK: 'checkout.errors.network',
  RATE_LIMITED: 'checkout.errors.rateLimited',
  VALIDATION: 'checkout.errors.validation',
  INSUFFICIENT_STOCK: 'checkout.errors.insufficientStock',
  ITEM_UNAVAILABLE: 'checkout.errors.itemUnavailable',
  CURRENCY_MISMATCH: 'checkout.errors.currencyMismatch',
  UNAUTHORIZED: 'checkout.errors.unauthorized',
  SERVER: 'checkout.errors.server',
} as const

export type OrderErrorKey = (typeof ORDER_ERROR_KEYS)[keyof typeof ORDER_ERROR_KEYS]

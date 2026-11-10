import type { OrderStatus } from '@/constants/order'

/** Sorts accepted by `GET /admin/orders` (orders-api-handoff.md 5.1). */
export const ADMIN_ORDER_SORTS = ['newest', 'oldest', 'total_desc', 'total_asc'] as const
export type AdminOrderSort = (typeof ADMIN_ORDER_SORTS)[number]

export const ADMIN_ORDER_DEFAULT_SORT: AdminOrderSort = 'newest'

export const ADMIN_ORDER_PAGE_SIZE = 20

export const ADMIN_ORDER_SKELETON_ROWS = 8

/** URL search-param keys of the admin order list; identical to the API query keys on purpose. */
export const ADMIN_ORDER_FILTER_PARAM = {
  Q: 'q',
  STATUS: 'status',
  FROM: 'from',
  TO: 'to',
  SORT: 'sort',
  PAGE: 'page',
} as const

/**
 * Order status is changed by other admins at any time, so admin order data is always treated
 * as stale (refetched on mount and window focus) instead of the app-wide 5 minute stale time.
 */
export const ADMIN_ORDER_STALE_TIME_MS = 0

/** `<input type="date">` value, kept as-is in the URL. */
export const DATE_INPUT_PATTERN = /^\d{4}-\d{2}-\d{2}$/

/**
 * Local-time bounds appended to a picked day. A bare date would mean 00:00 UTC on the server,
 * so the day is expanded in the admin's own time zone and sent as a full ISO timestamp.
 */
export const DAY_START_TIME = 'T00:00:00'
export const DAY_END_TIME = 'T23:59:59.999'

export const ADMIN_ORDER_SORT_LABEL_KEYS = {
  newest: 'admin.orders.list.sort.newest',
  oldest: 'admin.orders.list.sort.oldest',
  total_desc: 'admin.orders.list.sort.totalDesc',
  total_asc: 'admin.orders.list.sort.totalAsc',
} as const satisfies Record<AdminOrderSort, string>

/** Button label for moving an order to each target status. */
export const ADMIN_ORDER_ACTION_LABEL_KEYS = {
  pending: 'admin.orders.actions.toPending',
  confirmed: 'admin.orders.actions.toConfirmed',
  shipping: 'admin.orders.actions.toShipping',
  delivered: 'admin.orders.actions.toDelivered',
  cancelled: 'admin.orders.actions.toCancelled',
} as const satisfies Record<OrderStatus, string>

/** Extra warning in the confirm dialog for moves into a terminal status. */
export const ADMIN_ORDER_CONFIRM_WARNING_KEYS = {
  pending: null,
  confirmed: null,
  shipping: null,
  delivered: 'admin.orders.confirm.deliveredWarning',
  cancelled: 'admin.orders.confirm.cancelWarning',
} as const satisfies Record<OrderStatus, string | null>

/** Body field of `PATCH /admin/orders/:code/status`. */
export const ADMIN_ORDER_STATUS_FIELD = 'status'

/** Same look as AdminFilterSelect, shared by the order sort select and date inputs. */
export const ADMIN_FIELD_LABEL_CLASS =
  'flex min-w-0 flex-col gap-1 text-xs font-medium uppercase tracking-wide text-muted-foreground'
export const ADMIN_FIELD_CONTROL_CLASS =
  'h-10 w-full min-w-0 rounded-md border border-input bg-card px-3 text-sm font-medium normal-case tracking-normal text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'

/** Joins the allowed statuses listed in a 409 message. */
export const STATUS_LIST_SEPARATOR = ', '

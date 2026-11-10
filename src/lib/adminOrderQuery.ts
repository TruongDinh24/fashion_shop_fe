import {
  ADMIN_ORDER_DEFAULT_SORT,
  ADMIN_ORDER_FILTER_PARAM,
  ADMIN_ORDER_PAGE_SIZE,
  ADMIN_ORDER_SORTS,
  DATE_INPUT_PATTERN,
  DAY_END_TIME,
  DAY_START_TIME,
  type AdminOrderSort,
} from '@/constants/adminOrders'
import { DEFAULT_PAGE, MAX_PAGE, SEARCH_MAX_LENGTH } from '@/constants/catalog'
import { ORDER_STATUSES, type OrderStatus } from '@/constants/order'
import type {
  AdminOrderFilterPatch,
  AdminOrderFilters,
  ListAdminOrdersParams,
} from '@/types/adminOrder'

export const EMPTY_ADMIN_ORDER_FILTERS: AdminOrderFilters = {
  q: '',
  status: '',
  from: '',
  to: '',
  sort: ADMIN_ORDER_DEFAULT_SORT,
  page: DEFAULT_PAGE,
}

function isStatus(value: string | null): value is OrderStatus {
  return ORDER_STATUSES.some((candidate) => candidate === value)
}

function isSort(value: string | null): value is AdminOrderSort {
  return ADMIN_ORDER_SORTS.some((candidate) => candidate === value)
}

/** Converts a picked day plus a local time to an ISO timestamp; null when the day is invalid. */
function toLocalIso(day: string, time: string): string | null {
  const date = new Date(`${day}${time}`)
  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

const MONTH_INDEX_OFFSET = 1

/**
 * True for a real calendar day. `new Date('2025-02-30T00:00:00')` silently rolls over to March,
 * so the parts are rebuilt and compared (round trip) instead of trusting the parser.
 */
function isCalendarDay(value: string): boolean {
  const [year, month, day] = value.split('-').map(Number)
  if (year === undefined || month === undefined || day === undefined) {
    return false
  }
  const date = new Date(year, month - MONTH_INDEX_OFFSET, day)
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - MONTH_INDEX_OFFSET &&
    date.getDate() === day
  )
}

function parseDay(value: string | null): string {
  return value !== null && DATE_INPUT_PATTERN.test(value) && isCalendarDay(value) ? value : ''
}

/** Highest valid page for a result set; an empty result still has page 1. */
export function lastPageOf(totalPages: number): number {
  return Math.max(totalPages, DEFAULT_PAGE)
}

function parsePage(value: string | null): number {
  const parsed = Number(value)
  return Number.isSafeInteger(parsed) && parsed >= DEFAULT_PAGE
    ? Math.min(parsed, MAX_PAGE)
    : DEFAULT_PAGE
}

export function parseAdminOrderFilters(params: URLSearchParams): AdminOrderFilters {
  const status = params.get(ADMIN_ORDER_FILTER_PARAM.STATUS)
  const sort = params.get(ADMIN_ORDER_FILTER_PARAM.SORT)

  return {
    q: (params.get(ADMIN_ORDER_FILTER_PARAM.Q) ?? '').trim().slice(0, SEARCH_MAX_LENGTH),
    status: isStatus(status) ? status : '',
    from: parseDay(params.get(ADMIN_ORDER_FILTER_PARAM.FROM)),
    to: parseDay(params.get(ADMIN_ORDER_FILTER_PARAM.TO)),
    sort: isSort(sort) ? sort : ADMIN_ORDER_DEFAULT_SORT,
    page: parsePage(params.get(ADMIN_ORDER_FILTER_PARAM.PAGE)),
  }
}

export function toAdminOrderSearchParams(filters: AdminOrderFilters): URLSearchParams {
  const params = new URLSearchParams()
  const textEntries: ReadonlyArray<readonly [string, string]> = [
    [ADMIN_ORDER_FILTER_PARAM.Q, filters.q],
    [ADMIN_ORDER_FILTER_PARAM.STATUS, filters.status],
    [ADMIN_ORDER_FILTER_PARAM.FROM, filters.from],
    [ADMIN_ORDER_FILTER_PARAM.TO, filters.to],
  ]
  for (const [key, value] of textEntries) {
    if (value) {
      params.set(key, value)
    }
  }
  if (filters.sort !== ADMIN_ORDER_DEFAULT_SORT) {
    params.set(ADMIN_ORDER_FILTER_PARAM.SORT, filters.sort)
  }
  if (filters.page !== DEFAULT_PAGE) {
    params.set(ADMIN_ORDER_FILTER_PARAM.PAGE, String(filters.page))
  }
  return params
}

/** Applies a patch; any change except an explicit page change resets to page 1. */
export function applyAdminOrderFilterPatch(
  current: AdminOrderFilters,
  patch: AdminOrderFilterPatch,
): AdminOrderFilters {
  return { ...current, ...patch, page: patch.page ?? DEFAULT_PAGE }
}

/** Search text is not counted: it has its own input. */
export function countActiveAdminOrderFilters(filters: AdminOrderFilters): number {
  return [filters.status, filters.from, filters.to].filter(Boolean).length
}

/** `YYYY-MM-DD` strings compare correctly as text. The server would answer 400 for this. */
export function isDateRangeInvalid(filters: AdminOrderFilters): boolean {
  return filters.from !== '' && filters.to !== '' && filters.from > filters.to
}

export function toAdminOrderApiParams(filters: AdminOrderFilters): ListAdminOrdersParams {
  const from = filters.from ? toLocalIso(filters.from, DAY_START_TIME) : null
  const to = filters.to ? toLocalIso(filters.to, DAY_END_TIME) : null
  return {
    page: filters.page,
    limit: ADMIN_ORDER_PAGE_SIZE,
    sort: filters.sort,
    ...(filters.q ? { q: filters.q } : {}),
    ...(filters.status ? { status: filters.status } : {}),
    ...(from ? { from } : {}),
    ...(to ? { to } : {}),
  }
}

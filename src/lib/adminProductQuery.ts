import {
  ADMIN_PRODUCT_PAGE_SIZE,
  ADMIN_PRODUCT_SORTS,
  ADMIN_PRODUCT_STATUSES,
  type AdminProductSort,
  type AdminProductStatus,
} from '@/constants/admin'
import {
  ADMIN_PRODUCT_API_LANGUAGE,
  ADMIN_PRODUCT_DEFAULT_SORT,
  ADMIN_PRODUCT_FILTER_PARAM,
} from '@/constants/adminProductList'
import { DEFAULT_PAGE, MAX_PAGE, SEARCH_MAX_LENGTH } from '@/constants/catalog'
import type { AdminProductFilterPatch, AdminProductFilters } from '@/types/adminProductFilters'
import type { ListAdminProductsParams } from '@/types/adminProduct'

export const EMPTY_ADMIN_PRODUCT_FILTERS: AdminProductFilters = {
  q: '',
  status: '',
  brand: '',
  category: '',
  sort: ADMIN_PRODUCT_DEFAULT_SORT,
  page: DEFAULT_PAGE,
}

function isStatus(value: string | null): value is AdminProductStatus {
  return ADMIN_PRODUCT_STATUSES.some((candidate) => candidate === value)
}

function isSort(value: string | null): value is AdminProductSort {
  return ADMIN_PRODUCT_SORTS.some((candidate) => candidate === value)
}

function parsePage(value: string | null): number {
  const parsed = Number(value)
  return Number.isSafeInteger(parsed) && parsed >= DEFAULT_PAGE
    ? Math.min(parsed, MAX_PAGE)
    : DEFAULT_PAGE
}

export function parseAdminProductFilters(params: URLSearchParams): AdminProductFilters {
  const status = params.get(ADMIN_PRODUCT_FILTER_PARAM.STATUS)
  const sort = params.get(ADMIN_PRODUCT_FILTER_PARAM.SORT)

  return {
    q: (params.get(ADMIN_PRODUCT_FILTER_PARAM.Q) ?? '').trim().slice(0, SEARCH_MAX_LENGTH),
    status: isStatus(status) ? status : '',
    brand: params.get(ADMIN_PRODUCT_FILTER_PARAM.BRAND) ?? '',
    category: params.get(ADMIN_PRODUCT_FILTER_PARAM.CATEGORY) ?? '',
    sort: isSort(sort) ? sort : ADMIN_PRODUCT_DEFAULT_SORT,
    page: parsePage(params.get(ADMIN_PRODUCT_FILTER_PARAM.PAGE)),
  }
}

export function toAdminProductSearchParams(filters: AdminProductFilters): URLSearchParams {
  const params = new URLSearchParams()
  const textEntries: ReadonlyArray<readonly [string, string]> = [
    [ADMIN_PRODUCT_FILTER_PARAM.Q, filters.q],
    [ADMIN_PRODUCT_FILTER_PARAM.STATUS, filters.status],
    [ADMIN_PRODUCT_FILTER_PARAM.BRAND, filters.brand],
    [ADMIN_PRODUCT_FILTER_PARAM.CATEGORY, filters.category],
  ]

  for (const [key, value] of textEntries) {
    if (value) {
      params.set(key, value)
    }
  }
  if (filters.sort !== ADMIN_PRODUCT_DEFAULT_SORT) {
    params.set(ADMIN_PRODUCT_FILTER_PARAM.SORT, filters.sort)
  }
  if (filters.page !== DEFAULT_PAGE) {
    params.set(ADMIN_PRODUCT_FILTER_PARAM.PAGE, String(filters.page))
  }
  return params
}

/** Applies a patch; any change except an explicit page change resets to page 1. */
export function applyAdminProductFilterPatch(
  current: AdminProductFilters,
  patch: AdminProductFilterPatch,
): AdminProductFilters {
  return { ...current, ...patch, page: patch.page ?? DEFAULT_PAGE }
}

/** Search text is not counted: it has its own input and is not part of the "filters" group. */
export function countActiveAdminProductFilters(filters: AdminProductFilters): number {
  return [filters.status, filters.brand, filters.category].filter(Boolean).length
}

export function toAdminProductApiParams(filters: AdminProductFilters): ListAdminProductsParams {
  return {
    lang: ADMIN_PRODUCT_API_LANGUAGE,
    page: filters.page,
    limit: ADMIN_PRODUCT_PAGE_SIZE,
    sort: filters.sort,
    ...(filters.q ? { q: filters.q } : {}),
    ...(filters.status ? { status: filters.status } : {}),
    ...(filters.brand ? { brand: filters.brand } : {}),
    ...(filters.category ? { category: filters.category } : {}),
  }
}

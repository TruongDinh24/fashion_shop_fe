import {
  DEFAULT_PAGE,
  DEFAULT_SORT,
  FILTER_PARAM,
  MAX_PAGE,
  SEARCH_MAX_LENGTH,
  SORT_VALUES,
  type SortValue,
} from '@/constants/catalog'
import type { QueryParams } from '@/lib/apiClient'
import type { CatalogFilters } from '@/schemas/catalog'
import type { FilterPatch, ProductFilters } from '@/types/catalog'

export const EMPTY_FILTERS: ProductFilters = {
  q: '',
  category: '',
  brand: '',
  sport: '',
  gender: '',
  size: '',
  color: '',
  minPrice: null,
  maxPrice: null,
  sort: DEFAULT_SORT,
  page: DEFAULT_PAGE,
}

function isSortValue(value: string | null): value is SortValue {
  return SORT_VALUES.some((candidate) => candidate === value)
}

function parseNonNegativeInt(value: string | null): number | null {
  if (value === null || value === '') {
    return null
  }
  const parsed = Number(value)
  return Number.isSafeInteger(parsed) && parsed >= 0 ? parsed : null
}

/** An inverted range would be rejected by the API; drop the upper bound instead. */
function normalizePriceRange(
  min: number | null,
  max: number | null,
): Pick<ProductFilters, 'minPrice' | 'maxPrice'> {
  return min !== null && max !== null && min > max
    ? { minPrice: min, maxPrice: null }
    : { minPrice: min, maxPrice: max }
}

export function parseFilters(params: URLSearchParams): ProductFilters {
  const sort = params.get(FILTER_PARAM.SORT)
  const page = parseNonNegativeInt(params.get(FILTER_PARAM.PAGE))
  const priceRange = normalizePriceRange(
    parseNonNegativeInt(params.get(FILTER_PARAM.MIN_PRICE)),
    parseNonNegativeInt(params.get(FILTER_PARAM.MAX_PRICE)),
  )

  return {
    q: (params.get(FILTER_PARAM.Q) ?? '').trim().slice(0, SEARCH_MAX_LENGTH),
    category: params.get(FILTER_PARAM.CATEGORY) ?? '',
    brand: params.get(FILTER_PARAM.BRAND) ?? '',
    sport: params.get(FILTER_PARAM.SPORT) ?? '',
    gender: params.get(FILTER_PARAM.GENDER) ?? '',
    size: params.get(FILTER_PARAM.SIZE) ?? '',
    color: params.get(FILTER_PARAM.COLOR) ?? '',
    ...priceRange,
    sort: isSortValue(sort) ? sort : DEFAULT_SORT,
    page: page && page >= DEFAULT_PAGE ? Math.min(page, MAX_PAGE) : DEFAULT_PAGE,
  }
}

export function toSearchParams(filters: ProductFilters): URLSearchParams {
  const params = new URLSearchParams()
  const textEntries: ReadonlyArray<readonly [string, string]> = [
    [FILTER_PARAM.Q, filters.q],
    [FILTER_PARAM.CATEGORY, filters.category],
    [FILTER_PARAM.BRAND, filters.brand],
    [FILTER_PARAM.SPORT, filters.sport],
    [FILTER_PARAM.GENDER, filters.gender],
    [FILTER_PARAM.SIZE, filters.size],
    [FILTER_PARAM.COLOR, filters.color],
  ]

  for (const [key, value] of textEntries) {
    if (value) {
      params.set(key, value)
    }
  }
  if (filters.minPrice !== null) {
    params.set(FILTER_PARAM.MIN_PRICE, String(filters.minPrice))
  }
  if (filters.maxPrice !== null) {
    params.set(FILTER_PARAM.MAX_PRICE, String(filters.maxPrice))
  }
  if (filters.sort !== DEFAULT_SORT) {
    params.set(FILTER_PARAM.SORT, filters.sort)
  }
  if (filters.page !== DEFAULT_PAGE) {
    params.set(FILTER_PARAM.PAGE, String(filters.page))
  }

  return params
}

/** Applies a patch; any change except an explicit page change resets to page 1. */
export function applyFilterPatch(current: ProductFilters, patch: FilterPatch): ProductFilters {
  const resetsPage = patch.page === undefined
  return { ...current, ...patch, page: resetsPage ? DEFAULT_PAGE : patch.page ?? DEFAULT_PAGE }
}

export function countActiveFilters(filters: ProductFilters): number {
  const values = [
    filters.category,
    filters.brand,
    filters.sport,
    filters.gender,
    filters.size,
    filters.color,
  ]
  const priceActive = filters.minPrice !== null || filters.maxPrice !== null
  return values.filter(Boolean).length + (priceActive ? 1 : 0)
}

/**
 * Category and sport slugs are language-specific. Returns the same object when every slug is
 * known to `options`, otherwise a copy with the unknown ones cleared.
 */
export function dropUnknownSlugs(filters: ProductFilters, options: CatalogFilters): ProductFilters {
  const knownCategories = new Set(
    options.categories.flatMap((node) => [node.slug, ...node.children.map((child) => child.slug)]),
  )
  const knownSports = new Set(options.sports.map((sport) => sport.slug))
  const category = knownCategories.has(filters.category) ? filters.category : ''
  const sport = knownSports.has(filters.sport) ? filters.sport : ''

  return category === filters.category && sport === filters.sport
    ? filters
    : { ...filters, category, sport }
}

/** `/products?...` link that applies `patch` on top of empty filters (no hand-built query strings). */
export function buildProductsPath(basePath: string, patch: FilterPatch): string {
  const query = toSearchParams({ ...EMPTY_FILTERS, ...patch }).toString()
  return query ? `${basePath}?${query}` : basePath
}

export function toApiQuery(filters: ProductFilters, limit: number): QueryParams {
  return {
    ...Object.fromEntries(toSearchParams({ ...filters, page: DEFAULT_PAGE })),
    sort: filters.sort,
    page: filters.page,
    limit,
  }
}

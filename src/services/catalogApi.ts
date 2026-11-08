import { API_ENDPOINTS } from '@/constants/api'
import type { Language } from '@/constants/i18n'
import { MAX_API_PAGE_SIZE } from '@/constants/catalog'
import { apiGet } from '@/lib/apiClient'
import { EMPTY_FILTERS, toApiQuery } from '@/lib/catalogQuery'
import {
  catalogFiltersSchema,
  productDetailResponseSchema,
  productListSchema,
  type CatalogFilters,
  type ProductDetail,
  type ProductList,
  type ProductListItem,
} from '@/schemas/catalog'
import type { ProductFilters } from '@/types/catalog'

export function fetchProducts(
  filters: ProductFilters,
  limit: number,
  lang: Language,
  signal?: AbortSignal,
): Promise<ProductList> {
  return apiGet(API_ENDPOINTS.PRODUCTS, productListSchema, lang, toApiQuery(filters, limit), signal)
}

/**
 * The API has no get-by-id. Pages through one brand+gender scope until the id shows up,
 * so a product is never missed just because the scope exceeds one page.
 */
export async function findProductInScope(
  scope: { id: string; brandSlug: string; gender: string },
  lang: Language,
  signal?: AbortSignal,
): Promise<ProductListItem | null> {
  const base: ProductFilters = { ...EMPTY_FILTERS, brand: scope.brandSlug, gender: scope.gender }

  for (let page = 1; ; page += 1) {
    const list = await fetchProducts({ ...base, page }, MAX_API_PAGE_SIZE, lang, signal)
    const match = list.items.find((item) => item.id === scope.id)
    if (match) {
      return match
    }
    if (page >= list.pagination.totalPages) {
      return null
    }
  }
}

export async function fetchProductBySlug(
  slug: string,
  lang: Language,
  signal?: AbortSignal,
): Promise<ProductDetail> {
  const { product } = await apiGet(
    `${API_ENDPOINTS.PRODUCTS}/${encodeURIComponent(slug)}`,
    productDetailResponseSchema,
    lang,
    {},
    signal,
  )
  return product
}

export function fetchCatalogFilters(lang: Language, signal?: AbortSignal): Promise<CatalogFilters> {
  return apiGet(API_ENDPOINTS.CATALOG_FILTERS, catalogFiltersSchema, lang, {}, signal)
}

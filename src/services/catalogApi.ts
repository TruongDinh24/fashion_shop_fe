import { API_ENDPOINTS } from '@/constants/api'
import { apiGet } from '@/lib/apiClient'
import { toApiQuery } from '@/lib/catalogQuery'
import {
  catalogFiltersSchema,
  productDetailResponseSchema,
  productListSchema,
  type CatalogFilters,
  type ProductDetail,
  type ProductList,
} from '@/schemas/catalog'
import type { ProductFilters } from '@/types/catalog'

export function fetchProducts(
  filters: ProductFilters,
  limit: number,
  signal?: AbortSignal,
): Promise<ProductList> {
  return apiGet(API_ENDPOINTS.PRODUCTS, productListSchema, toApiQuery(filters, limit), signal)
}

export async function fetchProductBySlug(
  slug: string,
  signal?: AbortSignal,
): Promise<ProductDetail> {
  const { product } = await apiGet(
    `${API_ENDPOINTS.PRODUCTS}/${encodeURIComponent(slug)}`,
    productDetailResponseSchema,
    {},
    signal,
  )
  return product
}

export function fetchCatalogFilters(signal?: AbortSignal): Promise<CatalogFilters> {
  return apiGet(API_ENDPOINTS.CATALOG_FILTERS, catalogFiltersSchema, {}, signal)
}

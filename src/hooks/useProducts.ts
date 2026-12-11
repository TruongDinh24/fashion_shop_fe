import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { PRODUCTS_PAGE_SIZE, QUERY_KEYS } from '@/constants/catalog'
import { fetchProducts } from '@/services/catalogApi'
import type { ProductFilters } from '@/types/catalog'

export function useProducts(filters: ProductFilters, enabled = true) {
  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCTS, filters],
    // No AbortSignal on purpose: StrictMode's dev-only unmount/remount would cancel the first
    // request and fire a duplicate. Without it the in-flight request is reused, and react-query
    // already ignores results for keys that are no longer active.
    queryFn: () => fetchProducts(filters, PRODUCTS_PAGE_SIZE),
    // Keep the previous list while paging/filtering.
    placeholderData: keepPreviousData,
    enabled,
  })
}

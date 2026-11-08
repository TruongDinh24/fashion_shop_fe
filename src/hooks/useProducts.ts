import { useQuery } from '@tanstack/react-query'
import { PRODUCTS_PAGE_SIZE, QUERY_KEYS } from '@/constants/catalog'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { fetchProducts } from '@/services/catalogApi'
import type { ProductFilters } from '@/types/catalog'

export function useProducts(filters: ProductFilters, enabled = true) {
  const lang = useCurrentLanguage()

  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCTS, lang, filters],
    // No AbortSignal on purpose: StrictMode's dev-only unmount/remount would cancel the first
    // request and fire a duplicate. Without it the in-flight request is reused, and react-query
    // already ignores results for keys that are no longer active.
    queryFn: () => fetchProducts(filters, PRODUCTS_PAGE_SIZE, lang),
    // Keep the previous list while paging/filtering, but never across a language switch:
    // old-language cards link to old-language slugs.
    placeholderData: (previous, previousQuery) =>
      previousQuery?.queryKey[1] === lang ? previous : undefined,
    enabled,
  })
}

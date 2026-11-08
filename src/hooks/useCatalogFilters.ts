import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { FILTERS_STALE_TIME_MS, QUERY_KEYS } from '@/constants/catalog'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { fetchCatalogFilters } from '@/services/catalogApi'

export function useCatalogFilters() {
  const lang = useCurrentLanguage()

  return useQuery({
    queryKey: [QUERY_KEYS.CATALOG_FILTERS, lang],
    queryFn: () => fetchCatalogFilters(lang),
    staleTime: FILTERS_STALE_TIME_MS,
    placeholderData: keepPreviousData,
  })
}

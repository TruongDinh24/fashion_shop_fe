import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { FILTERS_STALE_TIME_MS, QUERY_KEYS } from '@/constants/catalog'
import { fetchCatalogFilters } from '@/services/catalogApi'

export function useCatalogFilters() {
  return useQuery({
    queryKey: [QUERY_KEYS.CATALOG_FILTERS],
    queryFn: () => fetchCatalogFilters(),
    staleTime: FILTERS_STALE_TIME_MS,
    placeholderData: keepPreviousData,
  })
}

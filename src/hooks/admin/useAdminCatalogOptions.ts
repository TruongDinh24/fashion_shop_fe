import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { ADMIN_QUERY_KEYS } from '@/constants/query'
import { fetchAdminCatalogOptions } from '@/services/adminApi/options'
import type { AdminCatalogOptions } from '@/schemas/admin/options'

export function useAdminCatalogOptions(): UseQueryResult<AdminCatalogOptions, Error> {
  return useQuery<AdminCatalogOptions, Error>({
    queryKey: ADMIN_QUERY_KEYS.options.all,
    // No AbortSignal: see useAdminProducts (StrictMode would double-fire the request).
    queryFn: () => fetchAdminCatalogOptions(),
  })
}

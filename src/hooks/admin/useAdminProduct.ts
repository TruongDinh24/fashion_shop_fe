import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { ADMIN_QUERY_KEYS } from '@/constants/query'
import { fetchAdminProduct } from '@/services/adminApi/products'
import type { AdminProductDetail } from '@/schemas/admin/product'

/** Raw editing view. Disabled while `id` is undefined (create mode). */
export function useAdminProduct(id: string | undefined): UseQueryResult<AdminProductDetail, Error> {
  return useQuery<AdminProductDetail, Error>({
    queryKey: ADMIN_QUERY_KEYS.products.detail(id ?? ''),
    queryFn: ({ signal }) => fetchAdminProduct(id ?? '', signal),
    enabled: id !== undefined && id !== '',
    // The form diffs against this copy and replaces whole collections: never start from a cached one.
    refetchOnMount: 'always',
  })
}

import { keepPreviousData, useQuery, type UseQueryResult } from '@tanstack/react-query'
import { ADMIN_QUERY_KEYS } from '@/constants/query'
import { fetchAdminProducts } from '@/services/adminApi/products'
import type { AdminProductList } from '@/schemas/admin/product'
import type { ListAdminProductsParams } from '@/types/adminProduct'

/** Keeps the previous page on screen while the next filter/page loads. */
export function useAdminProducts(
  params: ListAdminProductsParams,
): UseQueryResult<AdminProductList, Error> {
  return useQuery<AdminProductList, Error>({
    queryKey: ADMIN_QUERY_KEYS.products.list(params),
    // No AbortSignal on purpose: StrictMode's dev-only unmount/remount would cancel the first
    // request and fire a duplicate. The in-flight request is reused instead.
    queryFn: () => fetchAdminProducts(params),
    placeholderData: keepPreviousData,
  })
}

import { keepPreviousData, useQuery, type UseQueryResult } from '@tanstack/react-query'
import { ADMIN_ORDER_STALE_TIME_MS } from '@/constants/adminOrders'
import { ADMIN_QUERY_KEYS, QUERY_RETRY_COUNT } from '@/constants/query'
import { isValidOrderCode } from '@/hooks/useMyOrder'
import { isOrderNotFound } from '@/lib/orderErrors'
import type { AdminOrderDetail, AdminOrderList } from '@/schemas/admin/order'
import { fetchAdminOrder, fetchAdminOrders } from '@/services/adminApi/orders'
import type { ListAdminOrdersParams } from '@/types/adminOrder'

/** Keeps the previous page on screen while the next filter/page loads. */
export function useAdminOrders(
  params: ListAdminOrdersParams,
  enabled: boolean,
): UseQueryResult<AdminOrderList, Error> {
  return useQuery<AdminOrderList, Error>({
    queryKey: ADMIN_QUERY_KEYS.orders.list(params),
    queryFn: () => fetchAdminOrders(params),
    placeholderData: keepPreviousData,
    enabled,
    staleTime: ADMIN_ORDER_STALE_TIME_MS,
    refetchOnWindowFocus: true,
  })
}

/** A malformed code never reaches the server; 400/404 answers are final and not retried. */
export function useAdminOrder(code: string): UseQueryResult<AdminOrderDetail, Error> {
  const normalized = code.trim().toUpperCase()
  return useQuery<AdminOrderDetail, Error>({
    queryKey: ADMIN_QUERY_KEYS.orders.detail(normalized),
    queryFn: () => fetchAdminOrder(normalized),
    enabled: isValidOrderCode(normalized),
    staleTime: ADMIN_ORDER_STALE_TIME_MS,
    refetchOnWindowFocus: true,
    retry: (failureCount, error) => !isOrderNotFound(error) && failureCount < QUERY_RETRY_COUNT,
  })
}

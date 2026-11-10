import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { ORDER_CODE_PATTERN } from '@/constants/order'
import { ORDER_QUERY_KEYS, QUERY_RETRY_COUNT } from '@/constants/query'
import { isOrderNotFound } from '@/lib/orderErrors'
import type { OrderDetail } from '@/schemas/order'
import { fetchMyOrder } from '@/services/orderApi'

export function isValidOrderCode(code: string): boolean {
  return ORDER_CODE_PATTERN.test(code.trim().toUpperCase())
}

/** A malformed code never reaches the server; 400/404 answers are final and not retried. */
export function useMyOrder(code: string): UseQueryResult<OrderDetail, Error> {
  const normalized = code.trim().toUpperCase()
  return useQuery<OrderDetail, Error>({
    queryKey: ORDER_QUERY_KEYS.detail(normalized),
    queryFn: () => fetchMyOrder(normalized),
    enabled: isValidOrderCode(normalized),
    retry: (failureCount, error) => !isOrderNotFound(error) && failureCount < QUERY_RETRY_COUNT,
  })
}

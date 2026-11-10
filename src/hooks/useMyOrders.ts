import { keepPreviousData, useQuery, type UseQueryResult } from '@tanstack/react-query'
import { ORDER_QUERY_KEYS } from '@/constants/query'
import type { OrderList } from '@/schemas/order'
import { fetchMyOrders } from '@/services/orderApi'
import type { ListOrdersParams } from '@/types/order'

/** Keeps the previous page on screen while the next status/page loads. */
export function useMyOrders(params: ListOrdersParams): UseQueryResult<OrderList, Error> {
  return useQuery<OrderList, Error>({
    queryKey: ORDER_QUERY_KEYS.list(params),
    queryFn: () => fetchMyOrders(params),
    placeholderData: keepPreviousData,
  })
}

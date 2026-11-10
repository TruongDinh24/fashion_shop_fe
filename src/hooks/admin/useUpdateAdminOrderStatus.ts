import { useMutation, useQueryClient, type UseMutationResult } from '@tanstack/react-query'
import { ORDER_STATUS } from '@/constants/order'
import { ADMIN_QUERY_KEYS, ORDER_QUERY_KEYS, SHOPPER_QUERY_PREFIXES } from '@/constants/query'
import type { AdminOrderDetail } from '@/schemas/admin/order'
import { updateAdminOrderStatus } from '@/services/adminApi/orders'
import type { UpdateOrderStatusVariables } from '@/types/adminOrder'
import { useInvalidateAdmin } from './useInvalidateAdmin'

/**
 * Re-renders from the PATCH response (another admin may have changed the order meanwhile).
 * Lists are invalidated, not the detail that was just written. Cancelling returns stock, so
 * product data is refreshed too. Invalidation is not awaited.
 */
export function useUpdateAdminOrderStatus(): UseMutationResult<
  AdminOrderDetail,
  Error,
  UpdateOrderStatusVariables
> {
  const queryClient = useQueryClient()
  const invalidate = useInvalidateAdmin()

  return useMutation<AdminOrderDetail, Error, UpdateOrderStatusVariables>({
    mutationFn: ({ code, status }) => updateAdminOrderStatus(code, status),
    onSuccess: (order) => {
      queryClient.setQueryData(ADMIN_QUERY_KEYS.orders.detail(order.code), order)
      const stockChanged = order.status === ORDER_STATUS.CANCELLED
      void invalidate(
        ADMIN_QUERY_KEYS.orders.lists,
        ORDER_QUERY_KEYS.all,
        ...(stockChanged ? [ADMIN_QUERY_KEYS.products.all, ...SHOPPER_QUERY_PREFIXES] : []),
      )
    },
  })
}

import { ADMIN_ORDER_STATUS_PATH, API_ENDPOINTS, HTTP_METHODS } from '@/constants/api'
import { ADMIN_ORDER_STATUS_FIELD } from '@/constants/adminOrders'
import type { OrderStatus } from '@/constants/order'
import { apiRequest } from '@/lib/apiClient'
import {
  adminOrderListSchema,
  adminOrderResponseSchema,
  type AdminOrderDetail,
  type AdminOrderList,
} from '@/schemas/admin/order'
import type { ListAdminOrdersParams } from '@/types/adminOrder'

function orderPath(code: string): string {
  return `${API_ENDPOINTS.ADMIN_ORDERS}/${encodeURIComponent(code)}`
}

export function fetchAdminOrders(params: ListAdminOrdersParams): Promise<AdminOrderList> {
  return apiRequest(HTTP_METHODS.GET, API_ENDPOINTS.ADMIN_ORDERS, adminOrderListSchema, {
    auth: true,
    query: { ...params },
  })
}

export async function fetchAdminOrder(code: string): Promise<AdminOrderDetail> {
  const { order } = await apiRequest(HTTP_METHODS.GET, orderPath(code), adminOrderResponseSchema, {
    auth: true,
  })
  return order
}

/** The server enforces the transition map; render from the returned order, never local state. */
export async function updateAdminOrderStatus(
  code: string,
  status: OrderStatus,
): Promise<AdminOrderDetail> {
  const { order } = await apiRequest(
    HTTP_METHODS.PATCH,
    `${orderPath(code)}${ADMIN_ORDER_STATUS_PATH}`,
    adminOrderResponseSchema,
    { auth: true, body: { [ADMIN_ORDER_STATUS_FIELD]: status } },
  )
  return order
}

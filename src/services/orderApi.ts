import { API_ENDPOINTS, HTTP_METHODS } from '@/constants/api'
import type { Language } from '@/constants/i18n'
import { ORDER_LIST_PARAM } from '@/constants/order'
import { apiRequest } from '@/lib/apiClient'
import {
  orderListSchema,
  orderResponseSchema,
  type OrderDetail,
  type OrderList,
} from '@/schemas/order'
import type { ListOrdersParams, PlaceOrderPayload } from '@/types/order'

/**
 * `lang` picks the language of the product-name snapshot stored in the order.
 * 201 (created) and 200 (replay of the same `clientRequestId`) share the same body.
 */
export async function placeOrder(payload: PlaceOrderPayload, lang: Language): Promise<OrderDetail> {
  const { order } = await apiRequest(HTTP_METHODS.POST, API_ENDPOINTS.ORDERS, orderResponseSchema, {
    body: payload,
    auth: true,
    lang,
  })
  return order
}

export function fetchMyOrders(params: ListOrdersParams): Promise<OrderList> {
  return apiRequest(HTTP_METHODS.GET, API_ENDPOINTS.ORDERS, orderListSchema, {
    auth: true,
    query: {
      [ORDER_LIST_PARAM.PAGE]: params.page,
      [ORDER_LIST_PARAM.LIMIT]: params.limit,
      [ORDER_LIST_PARAM.STATUS]: params.status,
    },
  })
}

/** Detail returns the stored snapshot, so no `lang` is sent. */
export async function fetchMyOrder(code: string): Promise<OrderDetail> {
  const { order } = await apiRequest(
    HTTP_METHODS.GET,
    `${API_ENDPOINTS.ORDERS}/${encodeURIComponent(code)}`,
    orderResponseSchema,
    { auth: true },
  )
  return order
}

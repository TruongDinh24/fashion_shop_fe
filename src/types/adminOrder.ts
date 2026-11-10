import type { AdminOrderSort } from '@/constants/adminOrders'
import type { OrderStatus } from '@/constants/order'

/** Mirrors the URL search params of the admin order list. Empty string means "not set". */
export interface AdminOrderFilters {
  q: string
  status: OrderStatus | ''
  /** Picked day `YYYY-MM-DD` (inclusive, admin's local time). */
  from: string
  /** Picked day `YYYY-MM-DD` (inclusive through the end of that day, local time). */
  to: string
  sort: AdminOrderSort
  page: number
}

export type AdminOrderFilterPatch = Partial<AdminOrderFilters>

/** Query sent to `GET /admin/orders`; `from`/`to` are full ISO timestamps. */
export interface ListAdminOrdersParams {
  page: number
  limit: number
  sort: AdminOrderSort
  q?: string
  status?: OrderStatus
  from?: string
  to?: string
}

export interface UpdateOrderStatusVariables {
  code: string
  status: OrderStatus
}

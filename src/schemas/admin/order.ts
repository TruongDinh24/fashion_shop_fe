import { z } from 'zod'
import { paginationSchema } from '@/schemas/catalog'
import { orderDetailSchema, orderListItemSchema, orderStatusSchema } from '@/schemas/order'

/** The account that placed the order (orders-api-handoff.md 5.1 / 5.2). */
export const adminOrderCustomerSchema = z.object({
  id: z.string(),
  email: z.string(),
  fullName: z.string(),
})

/** Customer list item plus recipient, phone and customer account. */
export const adminOrderListItemSchema = orderListItemSchema.extend({
  recipientName: z.string(),
  phone: z.string(),
  customer: adminOrderCustomerSchema,
})

export const adminOrderListSchema = z.object({
  items: z.array(adminOrderListItemSchema),
  pagination: paginationSchema,
})

/** Customer detail plus the customer account. */
export const adminOrderDetailSchema = orderDetailSchema.extend({
  customer: adminOrderCustomerSchema,
})

export const adminOrderResponseSchema = z.object({
  order: adminOrderDetailSchema,
})

/** `details[0].context` of a 409 ORDER_STATUS_TRANSITION_INVALID. */
export const orderTransitionContextSchema = z.object({
  from: orderStatusSchema,
  to: orderStatusSchema,
  allowed: z.array(orderStatusSchema),
})

export type AdminOrderCustomer = z.infer<typeof adminOrderCustomerSchema>
export type AdminOrderListItem = z.infer<typeof adminOrderListItemSchema>
export type AdminOrderList = z.infer<typeof adminOrderListSchema>
export type AdminOrderDetail = z.infer<typeof adminOrderDetailSchema>
export type OrderTransitionContext = z.infer<typeof orderTransitionContextSchema>

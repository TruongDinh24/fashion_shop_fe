import { z } from 'zod'
import { ORDER_STATUSES } from '@/constants/order'
import { paginationSchema } from '@/schemas/catalog'
import { nullableImageUrlSchema } from '@/schemas/imageUrl'

const moneySchema = z.number().int().nonnegative()

export const orderStatusSchema = z.enum(ORDER_STATUSES)

export const orderShippingSchema = z.object({
  recipientName: z.string(),
  phone: z.string(),
  addressLine: z.string(),
  ward: z.string(),
  district: z.string(),
  province: z.string(),
})

/** Snapshot of a line taken at order time; stays correct if the product changes later. */
export const orderLineSchema = z.object({
  sku: z.string(),
  /** Null once the product was deleted: do not link to it. */
  productId: z.string().nullable(),
  productName: z.string(),
  productSlug: z.string(),
  size: z.string(),
  colorCode: z.string(),
  colorLabel: z.string(),
  imageUrl: nullableImageUrlSchema,
  unitPrice: moneySchema,
  quantity: z.number().int().positive(),
  lineTotal: moneySchema,
})

export const orderDetailSchema = z.object({
  code: z.string(),
  status: orderStatusSchema,
  locale: z.string(),
  currency: z.string(),
  subtotal: moneySchema,
  shippingFee: moneySchema,
  total: moneySchema,
  itemCount: z.number().int().nonnegative(),
  shipping: orderShippingSchema,
  note: z.string().nullable(),
  items: z.array(orderLineSchema),
  cancelledAt: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export const orderResponseSchema = z.object({
  order: orderDetailSchema,
})

export const orderListItemSchema = z.object({
  code: z.string(),
  status: orderStatusSchema,
  currency: z.string(),
  total: moneySchema,
  /** Total units (sum of quantities), not the number of lines. */
  itemCount: z.number().int().nonnegative(),
  thumbnail: nullableImageUrlSchema,
  createdAt: z.string(),
})

export const orderListSchema = z.object({
  items: z.array(orderListItemSchema),
  pagination: paginationSchema,
})

/** `context` of a 409 INSUFFICIENT_STOCK detail. */
export const insufficientStockContextSchema = z.object({
  requested: z.number().int().nonnegative(),
  available: z.number().int().nonnegative(),
})

export type OrderShipping = z.infer<typeof orderShippingSchema>
export type OrderLine = z.infer<typeof orderLineSchema>
export type OrderDetail = z.infer<typeof orderDetailSchema>
export type OrderListItem = z.infer<typeof orderListItemSchema>
export type OrderList = z.infer<typeof orderListSchema>

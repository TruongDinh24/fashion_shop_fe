import type { CHECKOUT_FEEDBACK_KINDS, OrderErrorKey, OrderStatus } from '@/constants/order'
import type { OrderShipping } from '@/schemas/order'

export interface OrderItemInput {
  sku: string
  quantity: number
}

/** Body of `POST /orders`. Strict on the server: never add price/total/status. */
export interface PlaceOrderPayload {
  items: readonly OrderItemInput[]
  shipping: OrderShipping
  note?: string
  clientRequestId?: string
}

export interface ListOrdersParams {
  page: number
  limit: number
  status: OrderStatus | null
}

/** Cart line identity used in checkout banners. */
export interface AffectedLine {
  variantId: string
  name: string
  colorLabel: string
  size: string
}

/** A cart line whose quantity exceeded the stock the server reported. */
export interface StockIssue extends AffectedLine {
  requested: number
  available: number
}

/** Stock the server reported for one sku. */
export interface StockLimit {
  sku: string
  available: number
}

/** Feedback shown above the checkout form after a failed submit. */
export type CheckoutFeedback =
  | { kind: typeof CHECKOUT_FEEDBACK_KINDS.STOCK; issues: readonly StockIssue[] }
  | { kind: typeof CHECKOUT_FEEDBACK_KINDS.UNAVAILABLE; lines: readonly AffectedLine[] }
  | {
      kind: typeof CHECKOUT_FEEDBACK_KINDS.ERROR
      messageKey: OrderErrorKey
      requestId: string | null
    }

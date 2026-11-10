import { CHECKOUT_FEEDBACK_KINDS, ORDER_ERROR_KEYS, type OrderErrorKey } from '@/constants/order'
import { getErrorRequestId } from '@/lib/adminErrors'
import type { CartLine } from '@/schemas/cart'
import type { AffectedLine, CheckoutFeedback, StockLimit } from '@/types/order'

function toAffected(line: CartLine): AffectedLine {
  return {
    variantId: line.variantId,
    name: line.name,
    colorLabel: line.colorLabel,
    size: line.size,
  }
}

export function errorFeedback(error: Error, messageKey: OrderErrorKey): CheckoutFeedback {
  return {
    kind: CHECKOUT_FEEDBACK_KINDS.ERROR,
    messageKey,
    requestId: getErrorRequestId(error),
  }
}

/** Lines (as they were before the update) whose quantity the server could not fill. */
export function stockFeedback(
  error: Error,
  lines: readonly CartLine[],
  limits: readonly StockLimit[],
): CheckoutFeedback {
  const availableBySku = new Map(limits.map((limit) => [limit.sku, limit.available]))
  const issues = lines.flatMap((line) => {
    const available = availableBySku.get(line.sku.trim())
    return available === undefined
      ? []
      : [{ ...toAffected(line), requested: line.quantity, available }]
  })
  return issues.length > 0
    ? { kind: CHECKOUT_FEEDBACK_KINDS.STOCK, issues }
    : errorFeedback(error, ORDER_ERROR_KEYS.INSUFFICIENT_STOCK)
}

/** Lines the server refused; they are removed from the cart by the caller. */
export function unavailableFeedback(
  error: Error,
  refused: readonly CartLine[],
): CheckoutFeedback {
  return refused.length > 0
    ? { kind: CHECKOUT_FEEDBACK_KINDS.UNAVAILABLE, lines: refused.map(toAffected) }
    : errorFeedback(error, ORDER_ERROR_KEYS.ITEM_UNAVAILABLE)
}

export function linesWithSkus(lines: readonly CartLine[], skus: readonly string[]): CartLine[] {
  const wanted = new Set(skus)
  return lines.filter((line) => wanted.has(line.sku.trim()))
}

import { API_ERROR_CODES, HTTP_STATUS } from '@/constants/api'
import type { CheckoutServerField } from '@/constants/checkout'
import { SERVER_TOO_BIG_CODE } from '@/constants/validation'
import { tooLongMessage } from '@/lib/validationMessage'
import {
  ORDER_BODY_FIELDS,
  ORDER_BODY_PATH_PREFIX,
  ORDER_CONTEXT_KEYS,
  ORDER_DETAIL_CODES,
  ORDER_ERROR_KEYS,
  PATH_SEPARATOR,
  type OrderErrorKey,
} from '@/constants/order'
import { ApiError, type ApiErrorDetail } from '@/lib/apiClient'
import { insufficientStockContextSchema } from '@/schemas/order'
import type { OrderItemInput, StockLimit } from '@/types/order'

/** `body.shipping.phone` -> `shipping.phone`; paths without the prefix are kept. */
export function stripBodyPrefix(path: string): string {
  return path.startsWith(ORDER_BODY_PATH_PREFIX) ? path.slice(ORDER_BODY_PATH_PREFIX.length) : path
}

/** Index of the order line a detail points at (`items.<i>.<field>`), or null. */
function lineIndexOf(detail: ApiErrorDetail): number | null {
  const [root, rawIndex] = stripBodyPrefix(detail.path).split(PATH_SEPARATOR)
  if (root !== ORDER_BODY_FIELDS.ITEMS || rawIndex === undefined) {
    return null
  }
  const index = Number(rawIndex)
  return Number.isSafeInteger(index) && index >= 0 ? index : null
}

/** Sku of the line a detail points at, read from the items that were actually sent. */
function sentSkuOf(detail: ApiErrorDetail, sent: readonly OrderItemInput[]): string | null {
  const index = lineIndexOf(detail)
  return index === null ? null : (sent[index]?.sku ?? null)
}

function detailsWithCode(error: ApiError, code: string): readonly ApiErrorDetail[] {
  return error.details.filter((detail) => detail.code === code)
}

/** 409 INSUFFICIENT_STOCK: the stock left for each refused sku. */
export function parseStockLimits(error: ApiError, sent: readonly OrderItemInput[]): StockLimit[] {
  return detailsWithCode(error, ORDER_DETAIL_CODES.INSUFFICIENT_STOCK).flatMap(
    (detail): StockLimit[] => {
      const sku = sentSkuOf(detail, sent)
      const context = insufficientStockContextSchema.safeParse(detail.context)
      return sku !== null && context.success ? [{ sku, available: context.data.available }] : []
    },
  )
}

/** 422 ORDER_ITEM_UNAVAILABLE: the skus the server refused (context first, then the sent index). */
export function parseUnavailableSkus(error: ApiError, sent: readonly OrderItemInput[]): string[] {
  return detailsWithCode(error, ORDER_DETAIL_CODES.ITEM_UNAVAILABLE).flatMap((detail) => {
    const fromContext = detail.context?.[ORDER_CONTEXT_KEYS.SKU]
    const sku = typeof fromContext === 'string' ? fromContext : sentSkuOf(detail, sent)
    return sku === null ? [] : [sku]
  })
}

/**
 * 400/409/422 are final answers for this exact payload: retrying with the same
 * `clientRequestId` would not help, so the next attempt gets a fresh one.
 */
export function isDefinitiveFailure(error: Error): boolean {
  if (!(error instanceof ApiError)) {
    return false
  }
  return (
    error.status === HTTP_STATUS.BAD_REQUEST ||
    error.status === HTTP_STATUS.CONFLICT ||
    error.status === HTTP_STATUS.UNPROCESSABLE_ENTITY
  )
}

const ORDER_ERROR_KEY_BY_CODE: Readonly<Partial<Record<string, OrderErrorKey>>> = {
  [API_ERROR_CODES.VALIDATION_ERROR]: ORDER_ERROR_KEYS.VALIDATION,
  [API_ERROR_CODES.INSUFFICIENT_STOCK]: ORDER_ERROR_KEYS.INSUFFICIENT_STOCK,
  [API_ERROR_CODES.ORDER_ITEM_UNAVAILABLE]: ORDER_ERROR_KEYS.ITEM_UNAVAILABLE,
  [API_ERROR_CODES.ORDER_CURRENCY_MISMATCH]: ORDER_ERROR_KEYS.CURRENCY_MISMATCH,
  [API_ERROR_CODES.UNAUTHORIZED]: ORDER_ERROR_KEYS.UNAUTHORIZED,
  [API_ERROR_CODES.INVALID_TOKEN]: ORDER_ERROR_KEYS.UNAUTHORIZED,
  [API_ERROR_CODES.NETWORK_ERROR]: ORDER_ERROR_KEYS.NETWORK,
  [API_ERROR_CODES.RATE_LIMITED]: ORDER_ERROR_KEYS.RATE_LIMITED,
  [API_ERROR_CODES.INTERNAL_ERROR]: ORDER_ERROR_KEYS.SERVER,
}

/** Branches on the error code, never on the server message. */
export function getOrderErrorKey(error: Error): OrderErrorKey {
  if (!(error instanceof ApiError)) {
    return ORDER_ERROR_KEYS.GENERIC
  }
  const byCode = ORDER_ERROR_KEY_BY_CODE[error.code]
  if (byCode) {
    return byCode
  }
  return error.status >= HTTP_STATUS.SERVER_ERROR_MIN ? ORDER_ERROR_KEYS.SERVER : ORDER_ERROR_KEYS.GENERIC
}

/** 400 VALIDATION_ERROR details, with the `body.` prefix removed from each path. */
export function getValidationDetails(error: Error): ApiErrorDetail[] {
  if (!(error instanceof ApiError) || error.code !== API_ERROR_CODES.VALIDATION_ERROR) {
    return []
  }
  return error.details.map((detail) => ({ ...detail, path: stripBodyPrefix(detail.path) }))
}

/** Form message for a server detail on an allow-listed field (an i18n key, maybe `key|max`). */
export function serverFieldMessage(field: CheckoutServerField, detail: ApiErrorDetail): string {
  if (detail.code === SERVER_TOO_BIG_CODE && field.max !== null) {
    return tooLongMessage(field.max)
  }
  return field.invalidKey
}

/** True for the 404 / malformed-code answers of `GET /orders/:code`. */
export function isOrderNotFound(error: Error | null): boolean {
  return (
    error instanceof ApiError &&
    (error.status === HTTP_STATUS.NOT_FOUND || error.status === HTTP_STATUS.BAD_REQUEST)
  )
}

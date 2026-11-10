import { API_ERROR_CODES, HTTP_STATUS } from '@/constants/api'
import { ApiError } from '@/lib/apiClient'
import { orderTransitionContextSchema, type OrderTransitionContext } from '@/schemas/admin/order'

/** 409 ORDER_STATUS_TRANSITION_INVALID: invalid move or a concurrent change by another admin. */
export function isOrderTransitionConflict(error: Error | null): error is ApiError {
  return (
    error instanceof ApiError &&
    error.status === HTTP_STATUS.CONFLICT &&
    error.code === API_ERROR_CODES.ORDER_STATUS_TRANSITION_INVALID
  )
}

/** `{ from, to, allowed }` of the first detail, or null when absent or malformed. */
export function getOrderTransitionContext(error: Error | null): OrderTransitionContext | null {
  if (!isOrderTransitionConflict(error)) {
    return null
  }
  const parsed = orderTransitionContextSchema.safeParse(error.details[0]?.context)
  return parsed.success ? parsed.data : null
}

/** The PATCH target vanished (404 ORDER_NOT_FOUND). */
export function isAdminOrderMissing(error: Error | null): boolean {
  return error instanceof ApiError && error.code === API_ERROR_CODES.ORDER_NOT_FOUND
}

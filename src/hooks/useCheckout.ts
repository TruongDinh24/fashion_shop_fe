import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useCallback, useRef, useState } from 'react'
import type { UseFormSetError } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { API_ERROR_CODES } from '@/constants/api'
import { QUERY_KEYS } from '@/constants/catalog'
import { CHECKOUT_SERVER_FIELDS, SERVER_ERROR_TYPE } from '@/constants/checkout'
import { JUST_PLACED_STATE_KEY, ORDER_ERROR_KEYS } from '@/constants/order'
import { ORDER_QUERY_KEYS } from '@/constants/query'
import { orderDetailPath } from '@/constants/routes'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { ApiError } from '@/lib/apiClient'
import { toOrderItems } from '@/lib/cart'
import {
  errorFeedback,
  linesWithSkus,
  stockFeedback,
  unavailableFeedback,
} from '@/lib/checkoutFeedback'
import {
  getOrderErrorKey,
  getValidationDetails,
  isDefinitiveFailure,
  parseStockLimits,
  parseUnavailableSkus,
  serverFieldMessage,
} from '@/lib/orderErrors'
import { createRequestId } from '@/lib/requestId'
import type { CheckoutFormInput, CheckoutFormValues } from '@/schemas/checkout'
import type { OrderDetail } from '@/schemas/order'
import { placeOrder } from '@/services/orderApi'
import { useCartStore } from '@/stores/cartStore'
import type { CheckoutFeedback, PlaceOrderPayload } from '@/types/order'

interface Attempt {
  fingerprint: string
  requestId: string | undefined
}

interface UseCheckoutResult {
  submit: (values: CheckoutFormValues) => void
  isPending: boolean
  /** True once an order was placed; the page is leaving, so it must not show the empty cart. */
  isPlaced: boolean
  feedback: CheckoutFeedback | null
}

function buildPayload(values: CheckoutFormValues): Omit<PlaceOrderPayload, 'clientRequestId'> {
  return {
    items: toOrderItems(useCartStore.getState().lines),
    shipping: values.shipping,
    ...(values.note === '' ? {} : { note: values.note }),
  }
}

export function useCheckout(setError: UseFormSetError<CheckoutFormInput>): UseCheckoutResult {
  const lang = useCurrentLanguage()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [feedback, setFeedback] = useState<CheckoutFeedback | null>(null)
  const [isPlaced, setIsPlaced] = useState(false)
  // One idempotency key per attempt: kept for retries of the same payload, renewed otherwise.
  const attempt = useRef<Attempt | null>(null)
  const inFlight = useRef(false)

  /** Allow-listed leaf fields get the error (first one focused); everything else -> banner. */
  const handleValidation = useCallback(
    (error: Error) => {
      const details = getValidationDetails(error)
      const matched = details.flatMap((detail) => {
        const field = CHECKOUT_SERVER_FIELDS.find((candidate) => candidate.path === detail.path)
        return field ? [{ field, detail }] : []
      })
      matched.forEach(({ field, detail }, index) => {
        setError(
          field.path,
          { type: SERVER_ERROR_TYPE, message: serverFieldMessage(field, detail) },
          { shouldFocus: index === 0 },
        )
      })
      const hasUnmatched = matched.length < details.length
      setFeedback(hasUnmatched ? errorFeedback(error, ORDER_ERROR_KEYS.VALIDATION) : null)
    },
    [setError],
  )

  const handleError = useCallback(
    (error: Error, payload: PlaceOrderPayload) => {
      if (isDefinitiveFailure(error)) {
        attempt.current = null
      }
      const cart = useCartStore.getState()
      if (!(error instanceof ApiError)) {
        setFeedback(errorFeedback(error, getOrderErrorKey(error)))
        return
      }
      switch (error.code) {
        case API_ERROR_CODES.VALIDATION_ERROR:
          handleValidation(error)
          return
        case API_ERROR_CODES.INSUFFICIENT_STOCK: {
          const limits = parseStockLimits(error, payload.items)
          setFeedback(stockFeedback(error, cart.lines, limits))
          cart.applyStockLimits(limits)
          return
        }
        case API_ERROR_CODES.ORDER_ITEM_UNAVAILABLE: {
          const refused = linesWithSkus(cart.lines, parseUnavailableSkus(error, payload.items))
          setFeedback(unavailableFeedback(error, refused))
          cart.removeItems(refused.map((line) => line.variantId))
          return
        }
        default:
          setFeedback(errorFeedback(error, getOrderErrorKey(error)))
      }
    },
    [handleValidation],
  )

  const handleSuccess = useCallback(
    (order: OrderDetail, payload: PlaceOrderPayload) => {
      attempt.current = null
      setIsPlaced(true)
      queryClient.setQueryData(ORDER_QUERY_KEYS.detail(order.code), order)
      void queryClient.invalidateQueries({ queryKey: ORDER_QUERY_KEYS.lists })
      // Stock changed: product pages must not keep showing the old numbers.
      void queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] })
      void queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCT] })
      void navigate(orderDetailPath(order.code), {
        replace: true,
        state: { [JUST_PLACED_STATE_KEY]: true },
      })
      // Only what was sent leaves the cart: lines added during the request stay.
      useCartStore.getState().removeOrderedItems(payload.items)
    },
    [navigate, queryClient],
  )

  const mutation = useMutation<OrderDetail, Error, PlaceOrderPayload>({
    mutationFn: (payload) => placeOrder(payload, lang),
    onSuccess: handleSuccess,
    onError: handleError,
    onSettled: () => {
      inFlight.current = false
    },
  })

  const { mutate } = mutation
  const submit = useCallback(
    (values: CheckoutFormValues) => {
      // A ref, not `isPending`: a double click lands before React re-renders the disabled button.
      if (inFlight.current) {
        return
      }
      const payload = buildPayload(values)
      if (payload.items.length === 0) {
        return
      }
      // `lang` is left out of the fingerprint on purpose: it only picks the language of the name
      // snapshot. A retry after switching language reuses the key, so the server replays the
      // first order (in the first language) instead of creating a duplicate.
      const fingerprint = JSON.stringify(payload)
      if (attempt.current?.fingerprint !== fingerprint) {
        attempt.current = { fingerprint, requestId: createRequestId() }
      }
      const { requestId } = attempt.current
      inFlight.current = true
      setFeedback(null)
      mutate(requestId === undefined ? payload : { ...payload, clientRequestId: requestId })
    },
    [mutate],
  )

  return { submit, isPending: mutation.isPending, isPlaced, feedback }
}

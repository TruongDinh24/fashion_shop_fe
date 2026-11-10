import type { HTMLInputAutoCompleteAttribute, HTMLAttributes } from 'react'
import type { FieldPath } from 'react-hook-form'
import { SHIPPING_LIMITS, VALIDATION_KEYS, type ValidationKey } from '@/constants/validation'
import type { CheckoutFormInput } from '@/schemas/checkout'
import type { OrderShipping } from '@/schemas/order'

export interface ShippingFieldConfig {
  name: keyof OrderShipping
  autoComplete: HTMLInputAutoCompleteAttribute
  inputMode?: HTMLAttributes<HTMLInputElement>['inputMode']
  type?: 'text' | 'tel'
  maxLength: number
  /** Spans both columns of the form grid on wide screens. */
  wide?: boolean
}

/** Shipping inputs in display order. Labels come from `checkout.fields.<name>`. */
export const SHIPPING_FIELDS: readonly ShippingFieldConfig[] = [
  { name: 'recipientName', autoComplete: 'name', maxLength: SHIPPING_LIMITS.RECIPIENT_NAME_MAX },
  {
    name: 'phone',
    autoComplete: 'tel',
    inputMode: 'tel',
    type: 'tel',
    maxLength: SHIPPING_LIMITS.PHONE_MAX,
  },
  {
    name: 'addressLine',
    autoComplete: 'street-address',
    maxLength: SHIPPING_LIMITS.ADDRESS_LINE_MAX,
    wide: true,
  },
  { name: 'ward', autoComplete: 'address-level3', maxLength: SHIPPING_LIMITS.AREA_NAME_MAX },
  { name: 'district', autoComplete: 'address-level2', maxLength: SHIPPING_LIMITS.AREA_NAME_MAX },
  { name: 'province', autoComplete: 'address-level1', maxLength: SHIPPING_LIMITS.AREA_NAME_MAX },
]

interface CheckoutServerFieldConfig {
  path: FieldPath<CheckoutFormInput>
  /** Max length, for the "too long" message; null when the field has no such message. */
  max: number | null
  /** Message for any other server complaint about the field. */
  invalidKey: ValidationKey
}

/**
 * The only form fields a server validation detail is attached to. Any other path (items.*,
 * parents like `shipping`, unknown keys) goes to the banner instead.
 */
export const CHECKOUT_SERVER_FIELDS = [
  {
    path: 'shipping.recipientName',
    max: SHIPPING_LIMITS.RECIPIENT_NAME_MAX,
    invalidKey: VALIDATION_KEYS.INVALID,
  },
  { path: 'shipping.phone', max: null, invalidKey: VALIDATION_KEYS.PHONE_INVALID },
  {
    path: 'shipping.addressLine',
    max: SHIPPING_LIMITS.ADDRESS_LINE_MAX,
    invalidKey: VALIDATION_KEYS.INVALID,
  },
  { path: 'shipping.ward', max: SHIPPING_LIMITS.AREA_NAME_MAX, invalidKey: VALIDATION_KEYS.INVALID },
  {
    path: 'shipping.district',
    max: SHIPPING_LIMITS.AREA_NAME_MAX,
    invalidKey: VALIDATION_KEYS.INVALID,
  },
  {
    path: 'shipping.province',
    max: SHIPPING_LIMITS.AREA_NAME_MAX,
    invalidKey: VALIDATION_KEYS.INVALID,
  },
  { path: 'note', max: SHIPPING_LIMITS.NOTE_MAX, invalidKey: VALIDATION_KEYS.INVALID },
] as const satisfies readonly CheckoutServerFieldConfig[]

/** react-hook-form error type of errors that came from the server. */
export const SERVER_ERROR_TYPE = 'server'

export type CheckoutServerField = (typeof CHECKOUT_SERVER_FIELDS)[number]

export const CHECKOUT_FIELD_ID_PREFIX = 'checkout'
export const CHECKOUT_NOTE_ROWS = 3
export const CHECKOUT_THUMB_ASPECT = 'aspect-[4/5]'

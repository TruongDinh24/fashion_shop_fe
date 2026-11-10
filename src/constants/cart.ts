import { ORDER_LIMITS } from '@/constants/order'

/** localStorage key of the persisted cart. Bump `CART_STORAGE_VERSION` when the line shape changes. */
export const CART_STORAGE_KEY = 'bp-cart'
export const CART_STORAGE_VERSION = 1

/** Smallest quantity a cart line can hold; lowering below it is done with "remove". */
export const MIN_QTY = 1
/** Per-line cap, independent of stock, so a single click cannot fill the cart with one item. */
export const MAX_QTY_PER_LINE = 10
/** Quantity sent by the add-to-cart button on the product detail page. */
export const DEFAULT_ADD_QTY = 1

/** Header badge shows `99+` above this count. */
export const CART_BADGE_MAX = 99

/** Why the add-to-cart button on the product detail page is disabled. */
export const ADD_TO_CART_BLOCK = {
  NO_VARIANT: 'noVariant',
  OUT_OF_STOCK: 'outOfStock',
  LIMIT_REACHED: 'limitReached',
} as const
export type AddToCartBlockReason = (typeof ADD_TO_CART_BLOCK)[keyof typeof ADD_TO_CART_BLOCK]

export const CART_TOAST_DURATION_MS = 4000
/** All add-to-cart toasts share one id: a new add replaces the old toast, and opening the cart dismisses it. */
export const CART_TOAST_ID = 'cart-added'
/** `POST /orders` accepts at most this many lines; checkout is blocked above it. */
export const MAX_ORDER_LINES = ORDER_LIMITS.MAX_LINES
export const CART_THUMB_ASPECT = 'aspect-[4/5]'

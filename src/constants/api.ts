export const API_BASE_PATH = '/api/v1'

export const API_ENDPOINTS = {
  PRODUCTS: '/products',
  CATALOG_FILTERS: '/catalog/filters',
} as const

export const API_ERROR_CODES = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  PRODUCT_NOT_FOUND: 'PRODUCT_NOT_FOUND',
  RATE_LIMITED: 'RATE_LIMITED',
  INVALID_RESPONSE: 'INVALID_RESPONSE',
  NETWORK_ERROR: 'NETWORK_ERROR',
  UNKNOWN: 'UNKNOWN',
} as const

export type ApiErrorCode = (typeof API_ERROR_CODES)[keyof typeof API_ERROR_CODES]

export const HTTP_STATUS = {
  NOT_FOUND: 404,
  TOO_MANY_REQUESTS: 429,
} as const

/** Dev proxy target. Browser calls stay same-origin, so the backend needs no CORS config. */
export const DEV_API_PROXY_TARGET = 'http://localhost:3000'

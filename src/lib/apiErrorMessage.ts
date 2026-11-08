import { API_ERROR_CODES } from '@/constants/api'
import { ApiError } from '@/lib/apiClient'

const ERROR_MESSAGE_KEYS = {
  rateLimited: 'catalog.error.rateLimited',
  validation: 'catalog.error.validation',
  generic: 'catalog.error.description',
} as const

type ErrorMessageKey = (typeof ERROR_MESSAGE_KEYS)[keyof typeof ERROR_MESSAGE_KEYS]

export function getCatalogErrorMessageKey(error: Error | null): ErrorMessageKey {
  if (error instanceof ApiError) {
    if (error.code === API_ERROR_CODES.RATE_LIMITED) {
      return ERROR_MESSAGE_KEYS.rateLimited
    }
    if (error.code === API_ERROR_CODES.VALIDATION_ERROR) {
      return ERROR_MESSAGE_KEYS.validation
    }
  }
  return ERROR_MESSAGE_KEYS.generic
}

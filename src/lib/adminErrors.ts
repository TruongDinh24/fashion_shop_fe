import type { FieldPath, FieldValues, UseFormSetError } from 'react-hook-form'
import { API_ERROR_CODES } from '@/constants/api'
import {
  ADMIN_ERROR_KEY_BY_CODE,
  ADMIN_ERROR_KEYS,
  type AdminErrorKey,
} from '@/constants/admin'
import { ApiError, type ApiErrorDetail } from '@/lib/apiClient'

export function getAdminErrorKey(error: Error | null): AdminErrorKey {
  if (error instanceof ApiError) {
    return ADMIN_ERROR_KEY_BY_CODE[error.code] ?? ADMIN_ERROR_KEYS.GENERIC
  }
  return ADMIN_ERROR_KEYS.GENERIC
}

/** `requestId` for the "copy error details" affordance; null for non-API errors. */
export function getErrorRequestId(error: Error | null): string | null {
  return error instanceof ApiError ? error.requestId : null
}

/** Text a user can paste to backend support: code, status, request id and field details. */
export function formatErrorDetails(error: ApiError): string {
  const lines = [`code: ${error.code}`, `status: ${error.status}`]
  if (error.requestId) {
    lines.push(`requestId: ${error.requestId}`)
  }
  for (const detail of error.details) {
    lines.push(`${detail.path}: ${detail.message}`)
  }
  return lines.join('\n')
}

/** Field-level problems the server reported (400 VALIDATION_ERROR, 422 UNPROCESSABLE_ENTITY). */
export function getFieldDetails(error: Error | null): readonly ApiErrorDetail[] {
  if (!(error instanceof ApiError)) {
    return []
  }
  const isFieldError =
    error.code === API_ERROR_CODES.VALIDATION_ERROR ||
    error.code === API_ERROR_CODES.UNPROCESSABLE_ENTITY
  return isFieldError ? error.details : []
}

type PathNode = object | string | number | boolean | null | undefined

/** True when `path` (dot notation, `variants.1.sku`) leads to a value in the form values. */
export function hasValueAtPath(root: object, path: string): boolean {
  let node: PathNode = root
  for (const segment of path.split('.')) {
    if (typeof node !== 'object' || node === null || !(segment in node)) {
      return false
    }
    node = (node as Record<string, PathNode>)[segment]
  }
  return true
}

/**
 * Server paths are dot-separated (`variants.1.sku`, `translations.vi.name`), which is the same
 * notation react-hook-form uses, so a path maps 1:1 to a form field.
 * Returns the details that could NOT be attached (empty path, or a path that is not a field of
 * `formValues` when given) so the caller can show them in a banner.
 */
export function applyServerErrorsToForm<TValues extends FieldValues>(
  error: Error | null,
  setError: UseFormSetError<TValues>,
  messageFor: (detail: ApiErrorDetail) => string,
  formValues?: TValues,
): readonly ApiErrorDetail[] {
  const unmatched: ApiErrorDetail[] = []
  for (const detail of getFieldDetails(error)) {
    if (detail.path === '' || (formValues && !hasValueAtPath(formValues, detail.path))) {
      unmatched.push(detail)
      continue
    }
    // The path comes from the server and cannot be checked against TValues at compile time.
    setError(detail.path as FieldPath<TValues>, {
      type: 'server',
      message: messageFor(detail),
    })
  }
  return unmatched
}

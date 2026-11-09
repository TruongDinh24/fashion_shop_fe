import type { FieldPath, FieldValues, UseFormSetError } from 'react-hook-form'
import type { ApiErrorCode } from '@/constants/api'
import {
  ATTRIBUTE_VALIDATION_KEYS,
  NAME_PATH_REPLACEMENT,
  SLUG_PATH_SUFFIX,
  USAGE_LABEL_KEYS,
  type AttributeValidationKey,
  type UsagePath,
} from '@/constants/attributes'
import { HTTP_STATUS } from '@/constants/api'
import { ApiError, type ApiErrorDetail } from '@/lib/apiClient'
import { applyServerErrorsToForm, getFieldDetails, hasValueAtPath } from '@/lib/adminErrors'

const VALIDATION_KEY_LIST: readonly string[] = Object.values(ATTRIBUTE_VALIDATION_KEYS)

/** A zod message is one of our i18n keys; anything else came from the server and is shown as is. */
export function isAttributeValidationKey(message: string): message is AttributeValidationKey {
  return VALIDATION_KEY_LIST.includes(message)
}

export function isNotFoundError(error: Error): boolean {
  return error instanceof ApiError && error.status === HTTP_STATUS.NOT_FOUND
}

/**
 * Slugs are unique per language, so a 409 names the clashing field in `details[0].path`
 * (e.g. the English slug). Slugs are not form fields, so it maps onto the matching name field.
 */
function conflictFieldPath<TValues extends FieldValues>(
  error: ApiError,
  formValues: TValues,
): FieldPath<TValues> | null {
  const serverPath = error.status === HTTP_STATUS.CONFLICT ? error.details[0]?.path : undefined
  const path = serverPath?.replace(SLUG_PATH_SUFFIX, NAME_PATH_REPLACEMENT)
  if (path === undefined || path === '' || !hasValueAtPath(formValues, path)) {
    return null
  }
  // The path comes from the server; hasValueAtPath confirmed it exists in the form values.
  return path as FieldPath<TValues>
}

/**
 * Attaches a failed save to the form: field details from 400/422 first, then the field a 409
 * names in its details, otherwise the field the error code points at (color code taken,
 * invalid parent...).
 */
export function applySaveErrorToForm<TValues extends FieldValues>(
  error: Error,
  setError: UseFormSetError<TValues>,
  fieldByCode: Readonly<Partial<Record<ApiErrorCode, FieldPath<TValues>>>>,
  messageFor: (detail: ApiErrorDetail) => string,
  fallbackMessage: string,
  formValues: TValues,
): void {
  if (getFieldDetails(error).length > 0) {
    applyServerErrorsToForm(error, setError, messageFor, formValues)
    return
  }
  if (error instanceof ApiError) {
    const path = conflictFieldPath(error, formValues) ?? fieldByCode[error.code]
    if (path !== undefined && path !== null) {
      setError(path, { type: 'server', message: fallbackMessage })
    }
  }
}

export interface UsageBlocker {
  /** i18n key of the blocker label, or null when the server sent a path we do not know. */
  labelKey: (typeof USAGE_LABEL_KEYS)[UsagePath] | null
  /** Raw server path, shown when there is no label. */
  path: string
  /** Number of rows still referring to the item, or the raw message when it has no number. */
  count: number | string
}

function findUsageLabelKey(path: string): UsageBlocker['labelKey'] {
  const match = Object.entries(USAGE_LABEL_KEYS).find(([key]) => key === path)
  return match ? match[1] : null
}

/** `409 *_IN_USE` details look like `{ path: "products", message: "4 products" }`. */
export function getUsageBlockers(error: Error | null): UsageBlocker[] {
  if (!(error instanceof ApiError) || error.status !== HTTP_STATUS.CONFLICT) {
    return []
  }
  return error.details
    .filter((detail) => detail.path !== '')
    .map((detail) => {
      const parsed = Number.parseInt(detail.message, 10)
      return {
        labelKey: findUsageLabelKey(detail.path),
        path: detail.path,
        count: Number.isNaN(parsed) ? detail.message : parsed,
      }
    })
}

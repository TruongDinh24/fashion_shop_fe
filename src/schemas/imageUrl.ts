import { z } from 'zod'

const SAFE_IMAGE_PROTOCOLS: readonly string[] = ['http:', 'https:']
const RELATIVE_URL_BASE = 'http://relative.invalid'

/** Only http(s) URLs and relative paths: javascript:, data: and the like are rejected. */
export function isSafeImageUrl(value: string): boolean {
  try {
    // Relative paths resolve against the dummy http base.
    return SAFE_IMAGE_PROTOCOLS.includes(new URL(value, RELATIVE_URL_BASE).protocol)
  } catch {
    return false
  }
}

/**
 * An unsafe image URL degrades to "no image" (placeholder) instead of failing the page. Only the
 * URL value is sanitized: a missing key or wrong type still fails validation, so contract drift
 * is not silently hidden.
 */
export const nullableImageUrlSchema = z
  .string()
  .nullable()
  .transform((value) => (value !== null && isSafeImageUrl(value) ? value : null))

export const requiredImageUrlSchema = z
  .string()
  .transform((value) => (isSafeImageUrl(value) ? value : ''))

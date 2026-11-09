import type { AdminProductGender, AdminProductStatus } from '@/constants/admin'
import { API_ERROR_CODES, type ApiErrorCode } from '@/constants/api'

/** 409 codes a product save can answer with: they name the clashing field in `details`. */
export const PRODUCT_CONFLICT_CODES: readonly ApiErrorCode[] = [
  API_ERROR_CODES.PRODUCT_SLUG_TAKEN,
  API_ERROR_CODES.SKU_ALREADY_EXISTS,
  API_ERROR_CODES.VARIANT_COMBINATION_TAKEN,
]

/**
 * Limits mirrored from the backend (admin-products.constants / catalog.constants), so the form
 * rejects what the server would answer with a 400.
 */
export const PRODUCT_IMAGE_URL_MAX_LENGTH = 2048
export const PRODUCT_IMAGE_ALT_MAX_LENGTH = 255
export const PRODUCT_NAME_MAX_LENGTH = 200
export const PRODUCT_DESCRIPTION_MAX_LENGTH = 5000
export const PRODUCT_SKU_MAX_LENGTH = 64
/** New variants get an internal SKU the admin never types: `V-` + random hex, e.g. `V-1A2B3C4D`. */
export const GENERATED_SKU_PREFIX = 'V-'
export const GENERATED_SKU_RANDOM_LENGTH = 8
export const PRODUCT_SIZE_MAX_LENGTH = 20
export const PRODUCT_SLUG_MAX_LENGTH = 120
export const PRODUCT_MAX_VARIANTS = 200
/** Upper bound of a PostgreSQL `integer` column: prices and stock are whole numbers up to it. */
export const PRODUCT_INT_MAX = 2_147_483_647

/** Lower-case words separated by single dashes, e.g. `giay-chay-bo-nam`. */
export const PRODUCT_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
/** An `http(s)` URL, or a relative storage key such as `products/x/1.jpg`. */
export const PRODUCT_IMAGE_REFERENCE_PATTERN = /^(?:https?:\/\/\S+|[A-Za-z0-9][A-Za-z0-9._/-]*)$/

export const PRODUCT_FORM_DEFAULTS = {
  GENDER: 'unisex',
  STATUS: 'draft',
  STOCK: '0',
} as const satisfies { GENDER: AdminProductGender; STATUS: AdminProductStatus; STOCK: string }

/** Schemas carry these i18n keys; the form translates them at render time. */
export const PRODUCT_FORM_VALIDATION_KEYS = {
  REQUIRED: 'admin.products.form.validation.required',
  PRICE_INVALID: 'admin.products.form.validation.priceInvalid',
  STOCK_INVALID: 'admin.products.form.validation.stockInvalid',
  NAME_TOO_LONG: 'admin.products.form.validation.nameTooLong',
  DESCRIPTION_TOO_LONG: 'admin.products.form.validation.descriptionTooLong',
  SLUG_INVALID: 'admin.products.form.validation.slugInvalid',
  SKU_TOO_LONG: 'admin.products.form.validation.skuTooLong',
  SIZE_TOO_LONG: 'admin.products.form.validation.sizeTooLong',
  TOO_MANY_VARIANTS: 'admin.products.form.validation.tooManyVariants',
  URL_DUPLICATE: 'admin.products.form.validation.urlDuplicate',
  SKU_DUPLICATE: 'admin.products.form.validation.skuDuplicate',
  VARIANT_DUPLICATE: 'admin.products.form.validation.variantDuplicate',
  ALT_TOO_LONG: 'admin.products.form.validation.altTooLong',
  URL_INVALID: 'admin.products.form.validation.urlInvalid',
  VARIANT_SKU_UNKNOWN: 'admin.products.form.validation.variantSkuUnknown',
  TOO_MANY_IMAGES: 'admin.products.form.validation.tooManyImages',
} as const

export type ProductFormValidationKey =
  (typeof PRODUCT_FORM_VALIDATION_KEYS)[keyof typeof PRODUCT_FORM_VALIDATION_KEYS]

export const PRODUCT_GENDER_LABEL_KEYS = {
  men: 'admin.products.form.genders.men',
  women: 'admin.products.form.genders.women',
  unisex: 'admin.products.form.genders.unisex',
  kids: 'admin.products.form.genders.kids',
} as const satisfies Record<AdminProductGender, string>

export const PRODUCT_STATUS_LABEL_KEYS = {
  draft: 'admin.products.form.statuses.draft',
  active: 'admin.products.form.statuses.active',
  archived: 'admin.products.form.statuses.archived',
} as const satisfies Record<AdminProductStatus, string>

export const UPLOAD_ITEM_STATUS = {
  QUEUED: 'queued',
  UPLOADING: 'uploading',
  FAILED: 'failed',
} as const

export type UploadItemStatus = (typeof UPLOAD_ITEM_STATUS)[keyof typeof UPLOAD_ITEM_STATUS]

export const UPLOAD_REJECTION_REASONS = {
  INVALID_TYPE: 'invalidType',
  TOO_LARGE: 'tooLarge',
  LIMIT_REACHED: 'limitReached',
} as const

export type UploadRejectionReason =
  (typeof UPLOAD_REJECTION_REASONS)[keyof typeof UPLOAD_REJECTION_REASONS]

export const UPLOAD_REJECTION_KEYS = {
  invalidType: 'admin.products.upload.rejected.invalidType',
  tooLarge: 'admin.products.upload.rejected.tooLarge',
  limitReached: 'admin.products.upload.rejected.limitReached',
} as const satisfies Record<UploadRejectionReason, string>

export const SIZE_DATALIST_ID = 'product-form-size-options'

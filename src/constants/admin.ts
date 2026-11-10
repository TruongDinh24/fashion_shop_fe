import { API_ERROR_CODES, type ApiErrorCode } from '@/constants/api'
import { ADMIN_ROUTES } from '@/constants/routes'

export const ADMIN_NAV_ITEMS = [
  { to: ADMIN_ROUTES.ORDERS, labelKey: 'admin.nav.orders', testId: 'admin-nav-orders' },
  { to: ADMIN_ROUTES.PRODUCTS, labelKey: 'admin.nav.products', testId: 'admin-nav-products' },
  { to: ADMIN_ROUTES.BRANDS, labelKey: 'admin.nav.brands', testId: 'admin-nav-brands' },
  { to: ADMIN_ROUTES.CATEGORIES, labelKey: 'admin.nav.categories', testId: 'admin-nav-categories' },
  { to: ADMIN_ROUTES.SPORTS, labelKey: 'admin.nav.sports', testId: 'admin-nav-sports' },
  { to: ADMIN_ROUTES.COLORS, labelKey: 'admin.nav.colors', testId: 'admin-nav-colors' },
] as const

export const ADMIN_PRODUCT_STATUSES = ['draft', 'active', 'archived'] as const
export type AdminProductStatus = (typeof ADMIN_PRODUCT_STATUSES)[number]

export const ADMIN_PRODUCT_SORTS = ['newest', 'oldest', 'updated', 'name'] as const
export type AdminProductSort = (typeof ADMIN_PRODUCT_SORTS)[number]

export const ADMIN_PRODUCT_GENDERS = ['men', 'women', 'unisex', 'kids'] as const
export type AdminProductGender = (typeof ADMIN_PRODUCT_GENDERS)[number]

export const ADMIN_PRODUCT_PAGE_SIZE = 20

/** Marks sub-categories inside a flat `<select>`. */
export const CATEGORY_CHILD_PREFIX = '— '

/** Languages the catalog is translated into; `vi` is the default and cannot be removed. */
export const TRANSLATION_LANGUAGES = ['vi', 'en'] as const
export type TranslationLanguage = (typeof TRANSLATION_LANGUAGES)[number]

export const ADMIN_ERROR_KEYS = {
  GENERIC: 'admin.errors.generic',
  NETWORK: 'admin.errors.network',
  RATE_LIMITED: 'admin.errors.rateLimited',
  VALIDATION: 'admin.errors.validation',
  UNAUTHORIZED: 'admin.errors.unauthorized',
  FORBIDDEN: 'admin.errors.forbidden',
  PRODUCT_NOT_FOUND: 'admin.errors.productNotFound',
  BRAND_NOT_FOUND: 'admin.errors.brandNotFound',
  CATEGORY_NOT_FOUND: 'admin.errors.categoryNotFound',
  SPORT_NOT_FOUND: 'admin.errors.sportNotFound',
  COLOR_NOT_FOUND: 'admin.errors.colorNotFound',
  SLUG_TAKEN: 'admin.errors.slugTaken',
  SKU_TAKEN: 'admin.errors.skuTaken',
  VARIANT_TAKEN: 'admin.errors.variantTaken',
  COLOR_CODE_TAKEN: 'admin.errors.colorCodeTaken',
  BRAND_IN_USE: 'admin.errors.brandInUse',
  CATEGORY_IN_USE: 'admin.errors.categoryInUse',
  SPORT_IN_USE: 'admin.errors.sportInUse',
  COLOR_IN_USE: 'admin.errors.colorInUse',
  CATEGORY_PARENT_INVALID: 'admin.errors.categoryParentInvalid',
  COLOR_CODE_IMMUTABLE: 'admin.errors.colorCodeImmutable',
  UNPROCESSABLE: 'admin.errors.unprocessable',
  UPLOAD_FILE_REQUIRED: 'admin.errors.uploadFileRequired',
  UPLOAD_TOO_LARGE: 'admin.errors.uploadTooLarge',
  UPLOAD_INVALID_TYPE: 'admin.errors.uploadInvalidType',
  UPLOAD_TOO_MANY_FILES: 'admin.errors.uploadTooManyFiles',
  STORAGE_NOT_CONFIGURED: 'admin.errors.storageNotConfigured',
  STORAGE_UPLOAD_FAILED: 'admin.errors.storageUploadFailed',
  ORDER_NOT_FOUND: 'admin.errors.orderNotFound',
  ORDER_TRANSITION_INVALID: 'admin.errors.orderTransitionInvalid',
} as const

export type AdminErrorKey = (typeof ADMIN_ERROR_KEYS)[keyof typeof ADMIN_ERROR_KEYS]

export const ADMIN_ERROR_KEY_BY_CODE: Readonly<Partial<Record<ApiErrorCode, AdminErrorKey>>> = {
  [API_ERROR_CODES.VALIDATION_ERROR]: ADMIN_ERROR_KEYS.VALIDATION,
  [API_ERROR_CODES.UNAUTHORIZED]: ADMIN_ERROR_KEYS.UNAUTHORIZED,
  [API_ERROR_CODES.INVALID_TOKEN]: ADMIN_ERROR_KEYS.UNAUTHORIZED,
  [API_ERROR_CODES.FORBIDDEN]: ADMIN_ERROR_KEYS.FORBIDDEN,
  [API_ERROR_CODES.PRODUCT_NOT_FOUND]: ADMIN_ERROR_KEYS.PRODUCT_NOT_FOUND,
  [API_ERROR_CODES.BRAND_NOT_FOUND]: ADMIN_ERROR_KEYS.BRAND_NOT_FOUND,
  [API_ERROR_CODES.CATEGORY_NOT_FOUND]: ADMIN_ERROR_KEYS.CATEGORY_NOT_FOUND,
  [API_ERROR_CODES.SPORT_NOT_FOUND]: ADMIN_ERROR_KEYS.SPORT_NOT_FOUND,
  [API_ERROR_CODES.COLOR_NOT_FOUND]: ADMIN_ERROR_KEYS.COLOR_NOT_FOUND,
  [API_ERROR_CODES.PRODUCT_SLUG_TAKEN]: ADMIN_ERROR_KEYS.SLUG_TAKEN,
  [API_ERROR_CODES.BRAND_SLUG_TAKEN]: ADMIN_ERROR_KEYS.SLUG_TAKEN,
  [API_ERROR_CODES.CATEGORY_SLUG_TAKEN]: ADMIN_ERROR_KEYS.SLUG_TAKEN,
  [API_ERROR_CODES.SPORT_SLUG_TAKEN]: ADMIN_ERROR_KEYS.SLUG_TAKEN,
  [API_ERROR_CODES.SKU_ALREADY_EXISTS]: ADMIN_ERROR_KEYS.SKU_TAKEN,
  [API_ERROR_CODES.VARIANT_COMBINATION_TAKEN]: ADMIN_ERROR_KEYS.VARIANT_TAKEN,
  [API_ERROR_CODES.COLOR_CODE_TAKEN]: ADMIN_ERROR_KEYS.COLOR_CODE_TAKEN,
  [API_ERROR_CODES.BRAND_IN_USE]: ADMIN_ERROR_KEYS.BRAND_IN_USE,
  [API_ERROR_CODES.CATEGORY_IN_USE]: ADMIN_ERROR_KEYS.CATEGORY_IN_USE,
  [API_ERROR_CODES.SPORT_IN_USE]: ADMIN_ERROR_KEYS.SPORT_IN_USE,
  [API_ERROR_CODES.COLOR_IN_USE]: ADMIN_ERROR_KEYS.COLOR_IN_USE,
  [API_ERROR_CODES.CATEGORY_PARENT_INVALID]: ADMIN_ERROR_KEYS.CATEGORY_PARENT_INVALID,
  [API_ERROR_CODES.COLOR_CODE_IMMUTABLE]: ADMIN_ERROR_KEYS.COLOR_CODE_IMMUTABLE,
  [API_ERROR_CODES.UNPROCESSABLE_ENTITY]: ADMIN_ERROR_KEYS.UNPROCESSABLE,
  [API_ERROR_CODES.UPLOAD_FILE_REQUIRED]: ADMIN_ERROR_KEYS.UPLOAD_FILE_REQUIRED,
  [API_ERROR_CODES.UPLOAD_TOO_LARGE]: ADMIN_ERROR_KEYS.UPLOAD_TOO_LARGE,
  [API_ERROR_CODES.UPLOAD_INVALID_TYPE]: ADMIN_ERROR_KEYS.UPLOAD_INVALID_TYPE,
  [API_ERROR_CODES.UPLOAD_TOO_MANY_FILES]: ADMIN_ERROR_KEYS.UPLOAD_TOO_MANY_FILES,
  [API_ERROR_CODES.STORAGE_NOT_CONFIGURED]: ADMIN_ERROR_KEYS.STORAGE_NOT_CONFIGURED,
  [API_ERROR_CODES.STORAGE_UPLOAD_FAILED]: ADMIN_ERROR_KEYS.STORAGE_UPLOAD_FAILED,
  [API_ERROR_CODES.ORDER_NOT_FOUND]: ADMIN_ERROR_KEYS.ORDER_NOT_FOUND,
  [API_ERROR_CODES.ORDER_STATUS_TRANSITION_INVALID]: ADMIN_ERROR_KEYS.ORDER_TRANSITION_INVALID,
  [API_ERROR_CODES.NETWORK_ERROR]: ADMIN_ERROR_KEYS.NETWORK,
  [API_ERROR_CODES.RATE_LIMITED]: ADMIN_ERROR_KEYS.RATE_LIMITED,
}

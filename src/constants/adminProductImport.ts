import { API_ERROR_CODES, type ApiErrorCode } from '@/constants/api'

const BYTES_PER_MIB = 1024 * 1024

/** Limits enforced by the backend; the client checks them only for fast feedback. */
export const PRODUCT_IMPORT_LIMITS = {
  MAX_FILE_BYTES: 2 * BYTES_PER_MIB,
  MAX_FILE_MIB: 2,
  MAX_PRODUCTS: 200,
  MAX_VARIANT_ROWS: 2000,
  MAX_IMAGE_ROWS: 2000,
  MAX_ERROR_DETAILS: 200,
} as const

export const PRODUCT_IMPORT_FILE_EXTENSION = '.xlsx'
export const PRODUCT_IMPORT_ACCEPT = PRODUCT_IMPORT_FILE_EXTENSION

/** The CORS config does not expose Content-Disposition, so the name is fixed on the client. */
export const PRODUCT_IMPORT_TEMPLATE_FILE_NAME = 'product-import-template.xlsx'

export const PRODUCT_IMPORT_FORM_FIELD = 'file'
export const PRODUCT_IMPORT_DRY_RUN_PARAM = 'dryRun'

/** Sheets of the template, in workbook order. */
export const PRODUCT_IMPORT_SHEETS = ['products', 'variants', 'images'] as const

/** Server `details[].code` that marks the cut-off entry instead of a real problem. */
export const PRODUCT_IMPORT_TRUNCATED_CODE = 'details_truncated'

export const PRODUCT_IMPORT_SHEET_FILTER_ALL = 'all'

export const PRODUCT_IMPORT_FILE_ERRORS = {
  NOT_XLSX: 'admin.products.import.errors.notXlsx',
  TOO_LARGE: 'admin.products.import.errors.fileTooLarge',
  EMPTY: 'admin.products.import.errors.fileEmpty',
} as const

export type ProductImportFileErrorKey =
  (typeof PRODUCT_IMPORT_FILE_ERRORS)[keyof typeof PRODUCT_IMPORT_FILE_ERRORS]

export const PRODUCT_IMPORT_ERROR_KEYS = {
  GENERIC: 'admin.products.import.errors.generic',
  NETWORK: 'admin.products.import.errors.network',
  RATE_LIMITED: 'admin.products.import.errors.rateLimited',
  FILE_REQUIRED: 'admin.products.import.errors.fileRequired',
  TOO_LARGE: 'admin.products.import.errors.fileTooLarge',
  INVALID_FILE: 'admin.products.import.errors.invalidFile',
  VALIDATION_FAILED: 'admin.products.import.errors.validationFailed',
  CONFLICT: 'admin.products.import.errors.conflict',
  TOO_MANY_ROWS: 'admin.products.import.errors.tooManyRows',
  MISSING_COLUMNS: 'admin.products.import.errors.missingColumns',
  UNAUTHORIZED: 'admin.products.import.errors.unauthorized',
  FORBIDDEN: 'admin.products.import.errors.forbidden',
} as const

export type ProductImportErrorKey =
  (typeof PRODUCT_IMPORT_ERROR_KEYS)[keyof typeof PRODUCT_IMPORT_ERROR_KEYS]

export const PRODUCT_IMPORT_ERROR_KEY_BY_CODE: Readonly<
  Partial<Record<ApiErrorCode, ProductImportErrorKey>>
> = {
  [API_ERROR_CODES.UPLOAD_FILE_REQUIRED]: PRODUCT_IMPORT_ERROR_KEYS.FILE_REQUIRED,
  [API_ERROR_CODES.UPLOAD_TOO_LARGE]: PRODUCT_IMPORT_ERROR_KEYS.TOO_LARGE,
  [API_ERROR_CODES.IMPORT_INVALID_FILE]: PRODUCT_IMPORT_ERROR_KEYS.INVALID_FILE,
  [API_ERROR_CODES.IMPORT_VALIDATION_FAILED]: PRODUCT_IMPORT_ERROR_KEYS.VALIDATION_FAILED,
  [API_ERROR_CODES.IMPORT_CONFLICT]: PRODUCT_IMPORT_ERROR_KEYS.CONFLICT,
  [API_ERROR_CODES.IMPORT_TOO_MANY_ROWS]: PRODUCT_IMPORT_ERROR_KEYS.TOO_MANY_ROWS,
  [API_ERROR_CODES.IMPORT_MISSING_COLUMNS]: PRODUCT_IMPORT_ERROR_KEYS.MISSING_COLUMNS,
  [API_ERROR_CODES.RATE_LIMITED]: PRODUCT_IMPORT_ERROR_KEYS.RATE_LIMITED,
  [API_ERROR_CODES.NETWORK_ERROR]: PRODUCT_IMPORT_ERROR_KEYS.NETWORK,
  [API_ERROR_CODES.UNAUTHORIZED]: PRODUCT_IMPORT_ERROR_KEYS.UNAUTHORIZED,
  [API_ERROR_CODES.INVALID_TOKEN]: PRODUCT_IMPORT_ERROR_KEYS.UNAUTHORIZED,
  [API_ERROR_CODES.FORBIDDEN]: PRODUCT_IMPORT_ERROR_KEYS.FORBIDDEN,
}

/** Transient failures of the real import; the file itself was not rejected. */
export const RETRYABLE_IMPORT_ERROR_CODES: readonly ApiErrorCode[] = [
  API_ERROR_CODES.RATE_LIMITED,
  API_ERROR_CODES.NETWORK_ERROR,
  API_ERROR_CODES.INTERNAL_ERROR,
  API_ERROR_CODES.UNKNOWN,
]

/** Codes whose `details` are a per-cell problem list worth rendering as a table. */
export const PRODUCT_IMPORT_TABLE_ERROR_CODES: readonly ApiErrorCode[] = [
  API_ERROR_CODES.IMPORT_VALIDATION_FAILED,
  API_ERROR_CODES.IMPORT_CONFLICT,
  API_ERROR_CODES.IMPORT_MISSING_COLUMNS,
]

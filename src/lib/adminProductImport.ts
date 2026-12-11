import {
  PRODUCT_IMPORT_ERROR_KEY_BY_CODE,
  PRODUCT_IMPORT_ERROR_KEYS,
  PRODUCT_IMPORT_FILE_ERRORS,
  PRODUCT_IMPORT_FILE_EXTENSION,
  PRODUCT_IMPORT_LIMITS,
  RETRYABLE_IMPORT_ERROR_CODES,
  PRODUCT_IMPORT_TABLE_ERROR_CODES,
  PRODUCT_IMPORT_TRUNCATED_CODE,
  type ProductImportErrorKey,
  type ProductImportFileErrorKey,
} from '@/constants/adminProductImport'
import { ApiError, type ApiErrorDetail } from '@/lib/apiClient'

/** Client-side pre-check for fast feedback; the server stays the source of truth. */
export function validateImportFile(file: File): ProductImportFileErrorKey | null {
  if (!file.name.toLowerCase().endsWith(PRODUCT_IMPORT_FILE_EXTENSION)) {
    return PRODUCT_IMPORT_FILE_ERRORS.NOT_XLSX
  }
  if (file.size === 0) {
    return PRODUCT_IMPORT_FILE_ERRORS.EMPTY
  }
  if (file.size > PRODUCT_IMPORT_LIMITS.MAX_FILE_BYTES) {
    return PRODUCT_IMPORT_FILE_ERRORS.TOO_LARGE
  }
  return null
}

export function getImportErrorKey(error: Error): ProductImportErrorKey {
  if (error instanceof ApiError) {
    return PRODUCT_IMPORT_ERROR_KEY_BY_CODE[error.code] ?? PRODUCT_IMPORT_ERROR_KEYS.GENERIC
  }
  return PRODUCT_IMPORT_ERROR_KEYS.GENERIC
}

export function hasImportDetailTable(error: Error): boolean {
  return (
    error instanceof ApiError &&
    PRODUCT_IMPORT_TABLE_ERROR_CODES.includes(error.code) &&
    splitImportDetails(error.details).rows.length > 0
  )
}

export interface TruncationInfo {
  total: number
  shown: number
}

export interface SplitImportDetails {
  rows: readonly ApiErrorDetail[]
  /** Set when the server cut the list; render "and N more", never a table row. */
  truncation: TruncationInfo | null
}

function readNumber(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null
}

function truncationOf(detail: ApiErrorDetail): TruncationInfo | null {
  const total = readNumber(detail.context?.total)
  const shown = readNumber(detail.context?.shown)
  return total !== null && shown !== null ? { total, shown } : null
}

export function splitImportDetails(details: readonly ApiErrorDetail[]): SplitImportDetails {
  const rows: ApiErrorDetail[] = []
  let truncation: TruncationInfo | null = null
  for (const detail of details) {
    if (detail.code === PRODUCT_IMPORT_TRUNCATED_CODE) {
      truncation = truncationOf(detail)
    } else {
      rows.push(detail)
    }
  }
  return { rows, truncation }
}

export function remainingProblemCount(truncation: TruncationInfo): number {
  return Math.max(truncation.total - truncation.shown, 0)
}

export interface ImportDetailLocation {
  sheet: string
  row: number | null
  column: string
  key: string
}

const PATH_SHEET_SEPARATOR = '!'
const PATH_COLUMN_SEPARATOR = '.'
const CELL_PATTERN = /^([A-Za-z]+)(\d+)$/
const ROW_RANGE_PATTERN = /^(\d+):\d+$/

function readString(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

interface PathLocation {
  sheet: string
  row: number | null
  column: string
}

/**
 * Server paths: `variants!D5` (cell), `products!7:7` (whole row), `variants.sku` (missing column)
 * or `variants` (missing sheet).
 */
function parsePath(path: string): PathLocation {
  const separatorIndex = path.indexOf(PATH_SHEET_SEPARATOR)
  if (separatorIndex === -1) {
    const [sheet = '', column = ''] = path.split(PATH_COLUMN_SEPARATOR)
    return { sheet, row: null, column }
  }
  const sheet = path.slice(0, separatorIndex)
  const target = path.slice(separatorIndex + PATH_SHEET_SEPARATOR.length)
  const cell = CELL_PATTERN.exec(target)
  if (cell) {
    return { sheet, row: Number(cell[2]), column: cell[1] ?? '' }
  }
  const rowRange = ROW_RANGE_PATTERN.exec(target)
  return { sheet, row: rowRange ? Number(rowRange[1]) : null, column: '' }
}

/** Prefers the machine-readable `context`; falls back to parsing the path. */
export function getImportDetailLocation(detail: ApiErrorDetail): ImportDetailLocation {
  const fromPath = parsePath(detail.path)
  return {
    sheet: readString(detail.context?.sheet) || fromPath.sheet,
    row: readNumber(detail.context?.row) ?? fromPath.row,
    column: readString(detail.context?.column) || fromPath.column,
    key: readString(detail.context?.key),
  }
}

/** A failed real import whose file is still valid: transient, so Import can be retried as is. */
export function isRetryableImportError(error: Error): boolean {
  return (
    error instanceof ApiError &&
    (RETRYABLE_IMPORT_ERROR_CODES as readonly string[]).includes(error.code)
  )
}

export function listImportSheets(rows: readonly ApiErrorDetail[]): readonly string[] {
  const sheets = new Set<string>()
  for (const detail of rows) {
    const { sheet } = getImportDetailLocation(detail)
    if (sheet) {
      sheets.add(sheet)
    }
  }
  return [...sheets]
}

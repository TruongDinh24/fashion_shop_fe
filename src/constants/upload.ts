const BYTES_PER_MIB = 1024 * 1024

export const UPLOAD_MAX_FILE_BYTES = 5 * BYTES_PER_MIB
export const PRODUCT_MAX_IMAGES = 50
export const UPLOAD_CONCURRENCY = 3

export const UPLOAD_ACCEPTED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const

export const UPLOAD_FORM_FIELDS = {
  SINGLE: 'file',
} as const

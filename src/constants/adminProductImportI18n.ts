import { PRODUCT_IMPORT_LIMITS } from '@/constants/adminProductImport'

/** Interpolation values shared by every import message that mentions a limit. */
export const PRODUCT_IMPORT_I18N_PARAMS = {
  maxMib: PRODUCT_IMPORT_LIMITS.MAX_FILE_MIB,
  maxProducts: PRODUCT_IMPORT_LIMITS.MAX_PRODUCTS,
  maxVariants: PRODUCT_IMPORT_LIMITS.MAX_VARIANT_ROWS,
  maxImages: PRODUCT_IMPORT_LIMITS.MAX_IMAGE_ROWS,
} as const

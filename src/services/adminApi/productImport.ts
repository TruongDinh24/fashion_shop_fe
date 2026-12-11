import { API_ENDPOINTS, HTTP_METHODS } from '@/constants/api'
import {
  PRODUCT_IMPORT_DRY_RUN_PARAM,
  PRODUCT_IMPORT_FORM_FIELD,
} from '@/constants/adminProductImport'
import { apiRequest, apiRequestBlob } from '@/lib/apiClient'
import {
  productImportResponseSchema,
  type ProductImportResponse,
} from '@/schemas/admin/productImport'

export function downloadProductImportTemplate(signal?: AbortSignal): Promise<Blob> {
  return apiRequestBlob(HTTP_METHODS.GET, API_ENDPOINTS.ADMIN_PRODUCT_IMPORT_TEMPLATE, {
    auth: true,
    signal,
  })
}

export interface ImportProductsParams {
  file: File
  /** Validates everything and writes nothing. */
  dryRun: boolean
  signal?: AbortSignal
}

export function importProducts({
  file,
  dryRun,
  signal,
}: ImportProductsParams): Promise<ProductImportResponse> {
  const formData = new FormData()
  formData.append(PRODUCT_IMPORT_FORM_FIELD, file)
  return apiRequest(
    HTTP_METHODS.POST,
    API_ENDPOINTS.ADMIN_PRODUCT_IMPORT,
    productImportResponseSchema,
    { auth: true, formData, query: { [PRODUCT_IMPORT_DRY_RUN_PARAM]: String(dryRun) }, signal },
  )
}

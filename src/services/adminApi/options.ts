import { API_ENDPOINTS, HTTP_METHODS } from '@/constants/api'
import { apiRequest } from '@/lib/apiClient'
import {
  adminCatalogOptionsSchema,
  type AdminCatalogOptions,
} from '@/schemas/admin/options'

/** Fills every drop-down of the product form, whatever the status of the products using them. */
export function fetchAdminCatalogOptions(signal?: AbortSignal): Promise<AdminCatalogOptions> {
  return apiRequest(
    HTTP_METHODS.GET,
    API_ENDPOINTS.ADMIN_CATALOG_OPTIONS,
    adminCatalogOptionsSchema,
    { auth: true, signal },
  )
}

import { API_ENDPOINTS, HTTP_METHODS } from '@/constants/api'
import { apiRequest, apiRequestNoContent } from '@/lib/apiClient'
import {
  adminBrandListSchema,
  adminBrandResponseSchema,
  type AdminBrand,
} from '@/schemas/admin/brand'
import type { CreateBrandPayload, UpdateBrandPayload } from '@/types/adminAttributes'

function brandPath(id: string): string {
  return `${API_ENDPOINTS.ADMIN_BRANDS}/${encodeURIComponent(id)}`
}

export async function fetchAdminBrands(signal?: AbortSignal): Promise<AdminBrand[]> {
  const { items } = await apiRequest(
    HTTP_METHODS.GET,
    API_ENDPOINTS.ADMIN_BRANDS,
    adminBrandListSchema,
    { auth: true, signal },
  )
  return items
}

export async function createAdminBrand(payload: CreateBrandPayload): Promise<AdminBrand> {
  const { brand } = await apiRequest(
    HTTP_METHODS.POST,
    API_ENDPOINTS.ADMIN_BRANDS,
    adminBrandResponseSchema,
    { auth: true, body: payload },
  )
  return brand
}

export async function updateAdminBrand(
  id: string,
  payload: UpdateBrandPayload,
): Promise<AdminBrand> {
  const { brand } = await apiRequest(HTTP_METHODS.PATCH, brandPath(id), adminBrandResponseSchema, {
    auth: true,
    body: payload,
  })
  return brand
}

/** Hard delete, `409 BRAND_IN_USE` while any product has the brand. */
export function deleteAdminBrand(id: string): Promise<void> {
  return apiRequestNoContent(HTTP_METHODS.DELETE, brandPath(id), { auth: true })
}

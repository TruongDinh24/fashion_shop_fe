import { API_ENDPOINTS, HTTP_METHODS } from '@/constants/api'
import { apiRequest, apiRequestNoContent } from '@/lib/apiClient'
import {
  adminColorListSchema,
  adminColorResponseSchema,
  type AdminColor,
} from '@/schemas/admin/color'
import type { CreateColorPayload, UpdateColorPayload } from '@/types/adminAttributes'

/** Colors are keyed by their code, not a uuid. */
function colorPath(code: string): string {
  return `${API_ENDPOINTS.ADMIN_COLORS}/${encodeURIComponent(code)}`
}

export async function fetchAdminColors(signal?: AbortSignal): Promise<AdminColor[]> {
  const { items } = await apiRequest(
    HTTP_METHODS.GET,
    API_ENDPOINTS.ADMIN_COLORS,
    adminColorListSchema,
    { auth: true, signal },
  )
  return items
}

export async function createAdminColor(payload: CreateColorPayload): Promise<AdminColor> {
  const { color } = await apiRequest(
    HTTP_METHODS.POST,
    API_ENDPOINTS.ADMIN_COLORS,
    adminColorResponseSchema,
    { auth: true, body: payload },
  )
  return color
}

export async function updateAdminColor(
  code: string,
  payload: UpdateColorPayload,
): Promise<AdminColor> {
  const { color } = await apiRequest(HTTP_METHODS.PATCH, colorPath(code), adminColorResponseSchema, {
    auth: true,
    body: payload,
  })
  return color
}

/** Hard delete, `409 COLOR_IN_USE` while any variant uses the color. */
export function deleteAdminColor(code: string): Promise<void> {
  return apiRequestNoContent(HTTP_METHODS.DELETE, colorPath(code), { auth: true })
}

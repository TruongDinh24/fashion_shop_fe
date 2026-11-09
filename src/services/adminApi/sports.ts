import { API_ENDPOINTS, HTTP_METHODS } from '@/constants/api'
import { apiRequest, apiRequestNoContent } from '@/lib/apiClient'
import {
  adminSportListSchema,
  adminSportResponseSchema,
  type AdminSport,
} from '@/schemas/admin/sport'
import type { CreateSportPayload, UpdateSportPayload } from '@/types/adminAttributes'

function sportPath(id: string): string {
  return `${API_ENDPOINTS.ADMIN_SPORTS}/${encodeURIComponent(id)}`
}

export async function fetchAdminSports(signal?: AbortSignal): Promise<AdminSport[]> {
  const { items } = await apiRequest(
    HTTP_METHODS.GET,
    API_ENDPOINTS.ADMIN_SPORTS,
    adminSportListSchema,
    { auth: true, signal },
  )
  return items
}

export async function createAdminSport(payload: CreateSportPayload): Promise<AdminSport> {
  const { sport } = await apiRequest(
    HTTP_METHODS.POST,
    API_ENDPOINTS.ADMIN_SPORTS,
    adminSportResponseSchema,
    { auth: true, body: payload },
  )
  return sport
}

export async function updateAdminSport(
  id: string,
  payload: UpdateSportPayload,
): Promise<AdminSport> {
  const { sport } = await apiRequest(HTTP_METHODS.PATCH, sportPath(id), adminSportResponseSchema, {
    auth: true,
    body: payload,
  })
  return sport
}

/** Hard delete, `409 SPORT_IN_USE` while any product is linked to it. */
export function deleteAdminSport(id: string): Promise<void> {
  return apiRequestNoContent(HTTP_METHODS.DELETE, sportPath(id), { auth: true })
}

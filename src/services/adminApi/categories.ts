import { API_ENDPOINTS, HTTP_METHODS } from '@/constants/api'
import { apiRequest, apiRequestNoContent } from '@/lib/apiClient'
import {
  adminCategoryListSchema,
  adminCategoryResponseSchema,
  type AdminCategory,
} from '@/schemas/admin/category'
import type { CreateCategoryPayload, UpdateCategoryPayload } from '@/types/adminAttributes'

function categoryPath(id: string): string {
  return `${API_ENDPOINTS.ADMIN_CATEGORIES}/${encodeURIComponent(id)}`
}

/** Flat list ordered by `sortOrder`; build the two-level tree from `parentId`. */
export async function fetchAdminCategories(signal?: AbortSignal): Promise<AdminCategory[]> {
  const { items } = await apiRequest(
    HTTP_METHODS.GET,
    API_ENDPOINTS.ADMIN_CATEGORIES,
    adminCategoryListSchema,
    { auth: true, signal },
  )
  return items
}

export async function createAdminCategory(payload: CreateCategoryPayload): Promise<AdminCategory> {
  const { category } = await apiRequest(
    HTTP_METHODS.POST,
    API_ENDPOINTS.ADMIN_CATEGORIES,
    adminCategoryResponseSchema,
    { auth: true, body: payload },
  )
  return category
}

export async function updateAdminCategory(
  id: string,
  payload: UpdateCategoryPayload,
): Promise<AdminCategory> {
  const { category } = await apiRequest(
    HTTP_METHODS.PATCH,
    categoryPath(id),
    adminCategoryResponseSchema,
    { auth: true, body: payload },
  )
  return category
}

/** Hard delete, `409 CATEGORY_IN_USE` while it has products or sub-categories. */
export function deleteAdminCategory(id: string): Promise<void> {
  return apiRequestNoContent(HTTP_METHODS.DELETE, categoryPath(id), { auth: true })
}

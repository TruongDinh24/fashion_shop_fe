import { useMutation, useQuery, type UseMutationResult, type UseQueryResult } from '@tanstack/react-query'
import { ADMIN_QUERY_KEYS, SHOPPER_QUERY_PREFIXES } from '@/constants/query'
import {
  createAdminCategory,
  deleteAdminCategory,
  fetchAdminCategories,
  updateAdminCategory,
} from '@/services/adminApi/categories'
import type { AdminCategory } from '@/schemas/admin/category'
import type { CreateCategoryPayload, UpdateCategoryPayload } from '@/types/adminAttributes'
import { useInvalidateAdmin } from './useInvalidateAdmin'

export interface UpdateCategoryVariables {
  id: string
  payload: UpdateCategoryPayload
}

/** Flat list ordered by `sortOrder`. */
export function useAdminCategories(): UseQueryResult<AdminCategory[], Error> {
  return useQuery<AdminCategory[], Error>({
    queryKey: ADMIN_QUERY_KEYS.categories.list(),
    queryFn: ({ signal }) => fetchAdminCategories(signal),
  })
}

function useInvalidateCategoryData(): () => void {
  const invalidate = useInvalidateAdmin()
  return () => {
    void invalidate(
      ADMIN_QUERY_KEYS.categories.all,
      ADMIN_QUERY_KEYS.options.all,
      ADMIN_QUERY_KEYS.products.all,
      ...SHOPPER_QUERY_PREFIXES,
    )
  }
}

export function useCreateAdminCategory(): UseMutationResult<
  AdminCategory,
  Error,
  CreateCategoryPayload
> {
  const invalidateCategoryData = useInvalidateCategoryData()
  return useMutation<AdminCategory, Error, CreateCategoryPayload>({
    mutationFn: createAdminCategory,
    onSuccess: invalidateCategoryData,
  })
}

export function useUpdateAdminCategory(): UseMutationResult<
  AdminCategory,
  Error,
  UpdateCategoryVariables
> {
  const invalidateCategoryData = useInvalidateCategoryData()
  return useMutation<AdminCategory, Error, UpdateCategoryVariables>({
    mutationFn: ({ id, payload }) => updateAdminCategory(id, payload),
    onSuccess: invalidateCategoryData,
  })
}

/** `409 CATEGORY_IN_USE` (details: `products`, `children`) while it has products or sub-categories. */
export function useDeleteAdminCategory(): UseMutationResult<void, Error, string> {
  const invalidateCategoryData = useInvalidateCategoryData()
  return useMutation<void, Error, string>({
    mutationFn: deleteAdminCategory,
    onSuccess: invalidateCategoryData,
  })
}

import { useMutation, useQuery, type UseMutationResult, type UseQueryResult } from '@tanstack/react-query'
import { ADMIN_QUERY_KEYS, SHOPPER_QUERY_PREFIXES } from '@/constants/query'
import {
  createAdminBrand,
  deleteAdminBrand,
  fetchAdminBrands,
  updateAdminBrand,
} from '@/services/adminApi/brands'
import type { AdminBrand } from '@/schemas/admin/brand'
import type { CreateBrandPayload, UpdateBrandPayload } from '@/types/adminAttributes'
import { useInvalidateAdmin } from './useInvalidateAdmin'

export interface UpdateBrandVariables {
  id: string
  payload: UpdateBrandPayload
}

export function useAdminBrands(): UseQueryResult<AdminBrand[], Error> {
  return useQuery<AdminBrand[], Error>({
    queryKey: ADMIN_QUERY_KEYS.brands.list(),
    queryFn: ({ signal }) => fetchAdminBrands(signal),
  })
}

/** Brand changes also refresh the form drop-downs and product rows that show the brand name. */
function useInvalidateBrandData(): () => void {
  const invalidate = useInvalidateAdmin()
  return () => {
    void invalidate(
      ADMIN_QUERY_KEYS.brands.all,
      ADMIN_QUERY_KEYS.options.all,
      ADMIN_QUERY_KEYS.products.all,
      ...SHOPPER_QUERY_PREFIXES,
    )
  }
}

export function useCreateAdminBrand(): UseMutationResult<AdminBrand, Error, CreateBrandPayload> {
  const invalidateBrandData = useInvalidateBrandData()
  return useMutation<AdminBrand, Error, CreateBrandPayload>({
    mutationFn: createAdminBrand,
    onSuccess: invalidateBrandData,
  })
}

export function useUpdateAdminBrand(): UseMutationResult<AdminBrand, Error, UpdateBrandVariables> {
  const invalidateBrandData = useInvalidateBrandData()
  return useMutation<AdminBrand, Error, UpdateBrandVariables>({
    mutationFn: ({ id, payload }) => updateAdminBrand(id, payload),
    onSuccess: invalidateBrandData,
  })
}

/** `409 BRAND_IN_USE` (`ApiError.details` has the product count) while products use the brand. */
export function useDeleteAdminBrand(): UseMutationResult<void, Error, string> {
  const invalidateBrandData = useInvalidateBrandData()
  return useMutation<void, Error, string>({
    mutationFn: deleteAdminBrand,
    onSuccess: invalidateBrandData,
  })
}

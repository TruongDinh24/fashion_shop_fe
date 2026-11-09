import { useMutation, useQueryClient, type UseMutationResult } from '@tanstack/react-query'
import { ADMIN_QUERY_KEYS, SHOPPER_QUERY_PREFIXES } from '@/constants/query'
import {
  archiveAdminProduct,
  createAdminProduct,
  updateAdminProduct,
} from '@/services/adminApi/products'
import type { AdminProductDetail } from '@/schemas/admin/product'
import type { CreateProductPayload, UpdateProductPayload } from '@/types/adminProduct'
import { useInvalidateAdmin } from './useInvalidateAdmin'

export interface UpdateProductVariables {
  id: string
  payload: UpdateProductPayload
}

/**
 * Everything a product change can make stale: its lists, the usage counts on attributes, the
 * form options (sizes in use) and the storefront queries. Not awaited: saving must not wait
 * for the refetches.
 */
function useInvalidateProductData(): () => void {
  const invalidate = useInvalidateAdmin()
  return () => {
    void invalidate(
      ADMIN_QUERY_KEYS.products.all,
      ADMIN_QUERY_KEYS.brands.all,
      ADMIN_QUERY_KEYS.categories.all,
      ADMIN_QUERY_KEYS.sports.all,
      ADMIN_QUERY_KEYS.colors.all,
      ADMIN_QUERY_KEYS.options.all,
      ...SHOPPER_QUERY_PREFIXES,
    )
  }
}

export function useCreateAdminProduct(): UseMutationResult<
  AdminProductDetail,
  Error,
  CreateProductPayload
> {
  const queryClient = useQueryClient()
  const invalidateProductData = useInvalidateProductData()

  return useMutation<AdminProductDetail, Error, CreateProductPayload>({
    mutationFn: createAdminProduct,
    onSuccess: (product) => {
      queryClient.setQueryData(ADMIN_QUERY_KEYS.products.detail(product.id), product)
      invalidateProductData()
    },
  })
}

/** Resolves with the saved product; render from it, not from local form state. */
export function useUpdateAdminProduct(): UseMutationResult<
  AdminProductDetail,
  Error,
  UpdateProductVariables
> {
  const queryClient = useQueryClient()
  const invalidateProductData = useInvalidateProductData()

  return useMutation<AdminProductDetail, Error, UpdateProductVariables>({
    mutationFn: ({ id, payload }) => updateAdminProduct(id, payload),
    onSuccess: (product) => {
      queryClient.setQueryData(ADMIN_QUERY_KEYS.products.detail(product.id), product)
      invalidateProductData()
    },
  })
}

/** Soft delete (status becomes `archived`). To restore, update the status back. */
export function useArchiveAdminProduct(): UseMutationResult<AdminProductDetail, Error, string> {
  const queryClient = useQueryClient()
  const invalidateProductData = useInvalidateProductData()

  return useMutation<AdminProductDetail, Error, string>({
    mutationFn: archiveAdminProduct,
    onSuccess: (product) => {
      queryClient.setQueryData(ADMIN_QUERY_KEYS.products.detail(product.id), product)
      invalidateProductData()
    },
  })
}

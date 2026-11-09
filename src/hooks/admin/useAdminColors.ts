import { useMutation, useQuery, type UseMutationResult, type UseQueryResult } from '@tanstack/react-query'
import { ADMIN_QUERY_KEYS, SHOPPER_QUERY_PREFIXES } from '@/constants/query'
import {
  createAdminColor,
  deleteAdminColor,
  fetchAdminColors,
  updateAdminColor,
} from '@/services/adminApi/colors'
import type { AdminColor } from '@/schemas/admin/color'
import type { CreateColorPayload, UpdateColorPayload } from '@/types/adminAttributes'
import { useInvalidateAdmin } from './useInvalidateAdmin'

export interface UpdateColorVariables {
  /** The color code (colors have no uuid). */
  code: string
  payload: UpdateColorPayload
}

export function useAdminColors(): UseQueryResult<AdminColor[], Error> {
  return useQuery<AdminColor[], Error>({
    queryKey: ADMIN_QUERY_KEYS.colors.list(),
    queryFn: ({ signal }) => fetchAdminColors(signal),
  })
}

function useInvalidateColorData(): () => void {
  const invalidate = useInvalidateAdmin()
  return () => {
    void invalidate(
      ADMIN_QUERY_KEYS.colors.all,
      ADMIN_QUERY_KEYS.options.all,
      ...SHOPPER_QUERY_PREFIXES,
    )
  }
}

export function useCreateAdminColor(): UseMutationResult<AdminColor, Error, CreateColorPayload> {
  const invalidateColorData = useInvalidateColorData()
  return useMutation<AdminColor, Error, CreateColorPayload>({
    mutationFn: createAdminColor,
    onSuccess: invalidateColorData,
  })
}

export function useUpdateAdminColor(): UseMutationResult<AdminColor, Error, UpdateColorVariables> {
  const invalidateColorData = useInvalidateColorData()
  return useMutation<AdminColor, Error, UpdateColorVariables>({
    mutationFn: ({ code, payload }) => updateAdminColor(code, payload),
    onSuccess: invalidateColorData,
  })
}

/** `409 COLOR_IN_USE` while any variant uses the color. */
export function useDeleteAdminColor(): UseMutationResult<void, Error, string> {
  const invalidateColorData = useInvalidateColorData()
  return useMutation<void, Error, string>({
    mutationFn: deleteAdminColor,
    onSuccess: invalidateColorData,
  })
}

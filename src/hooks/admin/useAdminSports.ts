import { useMutation, useQuery, type UseMutationResult, type UseQueryResult } from '@tanstack/react-query'
import { ADMIN_QUERY_KEYS, SHOPPER_QUERY_PREFIXES } from '@/constants/query'
import {
  createAdminSport,
  deleteAdminSport,
  fetchAdminSports,
  updateAdminSport,
} from '@/services/adminApi/sports'
import type { AdminSport } from '@/schemas/admin/sport'
import type { CreateSportPayload, UpdateSportPayload } from '@/types/adminAttributes'
import { useInvalidateAdmin } from './useInvalidateAdmin'

export interface UpdateSportVariables {
  id: string
  payload: UpdateSportPayload
}

export function useAdminSports(): UseQueryResult<AdminSport[], Error> {
  return useQuery<AdminSport[], Error>({
    queryKey: ADMIN_QUERY_KEYS.sports.list(),
    queryFn: ({ signal }) => fetchAdminSports(signal),
  })
}

function useInvalidateSportData(): () => void {
  const invalidate = useInvalidateAdmin()
  return () => {
    void invalidate(
      ADMIN_QUERY_KEYS.sports.all,
      ADMIN_QUERY_KEYS.options.all,
      ADMIN_QUERY_KEYS.products.all,
      ...SHOPPER_QUERY_PREFIXES,
    )
  }
}

export function useCreateAdminSport(): UseMutationResult<AdminSport, Error, CreateSportPayload> {
  const invalidateSportData = useInvalidateSportData()
  return useMutation<AdminSport, Error, CreateSportPayload>({
    mutationFn: createAdminSport,
    onSuccess: invalidateSportData,
  })
}

export function useUpdateAdminSport(): UseMutationResult<AdminSport, Error, UpdateSportVariables> {
  const invalidateSportData = useInvalidateSportData()
  return useMutation<AdminSport, Error, UpdateSportVariables>({
    mutationFn: ({ id, payload }) => updateAdminSport(id, payload),
    onSuccess: invalidateSportData,
  })
}

/** `409 SPORT_IN_USE` while any product is linked to the sport. */
export function useDeleteAdminSport(): UseMutationResult<void, Error, string> {
  const invalidateSportData = useInvalidateSportData()
  return useMutation<void, Error, string>({
    mutationFn: deleteAdminSport,
    onSuccess: invalidateSportData,
  })
}

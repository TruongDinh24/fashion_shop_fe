import { useQueryClient } from '@tanstack/react-query'
import { useCallback } from 'react'

type QueryKeyPrefix = readonly string[]

/** Invalidates every admin query whose key starts with one of the given prefixes. */
export function useInvalidateAdmin(): (...prefixes: QueryKeyPrefix[]) => Promise<void> {
  const queryClient = useQueryClient()

  return useCallback(
    async (...prefixes: QueryKeyPrefix[]) => {
      await Promise.all(
        prefixes.map((queryKey) => queryClient.invalidateQueries({ queryKey })),
      )
    },
    [queryClient],
  )
}

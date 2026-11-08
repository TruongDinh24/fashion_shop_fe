import { useQuery } from '@tanstack/react-query'
import { API_ERROR_CODES } from '@/constants/api'
import { QUERY_KEYS } from '@/constants/catalog'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { ApiError } from '@/lib/apiClient'
import { fetchProductBySlug } from '@/services/catalogApi'

export function useProduct(slug: string) {
  const lang = useCurrentLanguage()

  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCT, lang, slug],
    queryFn: () => fetchProductBySlug(slug, lang),
    retry: (failureCount, error) =>
      !(error instanceof ApiError && error.code === API_ERROR_CODES.PRODUCT_NOT_FOUND) &&
      failureCount < 1,
  })
}

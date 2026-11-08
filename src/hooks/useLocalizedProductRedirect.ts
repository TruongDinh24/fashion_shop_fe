import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { API_ERROR_CODES } from '@/constants/api'
import { productDetailPath, ROUTES } from '@/constants/routes'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { ApiError, isAbortError } from '@/lib/apiClient'
import type { ProductDetail } from '@/schemas/catalog'
import { findProductInScope } from '@/services/catalogApi'
import type { LocalizedProductRef } from '@/types/catalog'

interface Params {
  product: ProductDetail | undefined
  error: Error | null
  /** Slug currently in the route. */
  slug: string
}

/**
 * Slugs differ per language and the API has no get-by-id. When the language changes on a
 * detail page the old slug 404s, so we list the same brand in the new language, match the
 * product by id and swap the URL. Falls back to the list page if it cannot be resolved.
 * Only fires when the 404 is for the exact slug of the product we were showing, so an unrelated
 * bad URL can never redirect to a different product. Returns true while a resolution is in flight.
 */
export function useLocalizedProductRedirect({ product, error, slug }: Params): boolean {
  const lang = useCurrentLanguage()
  const navigate = useNavigate()
  const [lastKnown, setLastKnown] = useState<LocalizedProductRef | null>(null)

  // Remember the product that loaded in the previous language (state adjusted during render).
  if (product && (lastKnown?.id !== product.id || lastKnown.lang !== lang)) {
    setLastKnown({
      id: product.id,
      slug: product.slug,
      lang,
      brandSlug: product.brand.slug,
      gender: product.gender,
    })
  }

  const isNotFound = error instanceof ApiError && error.code === API_ERROR_CODES.PRODUCT_NOT_FOUND
  const pendingRef =
    isNotFound && lastKnown && lastKnown.lang !== lang && lastKnown.slug === slug ? lastKnown : null

  useEffect(() => {
    if (!pendingRef) {
      return
    }

    const controller = new AbortController()
    const go = (path: string) => {
      if (!controller.signal.aborted) {
        void navigate(path, { replace: true })
      }
    }

    findProductInScope(pendingRef, lang, controller.signal)
      .then((match) => go(match ? productDetailPath(match.slug) : ROUTES.PRODUCTS))
      .catch((reason: unknown) => {
        if (!isAbortError(reason)) {
          go(ROUTES.PRODUCTS)
        }
      })

    return () => controller.abort()
  }, [pendingRef, lang, navigate])

  return pendingRef !== null
}

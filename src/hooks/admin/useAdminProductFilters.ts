import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams, type SetURLSearchParams } from 'react-router'
import {
  applyAdminProductFilterPatch,
  countActiveAdminProductFilters,
  EMPTY_ADMIN_PRODUCT_FILTERS,
  parseAdminProductFilters,
  toAdminProductSearchParams,
} from '@/lib/adminProductQuery'
import type { AdminProductFilterPatch } from '@/types/adminProductFilters'

interface UpdateOptions {
  replace?: boolean
}

interface LatestUrlState {
  searchParams: URLSearchParams
  setSearchParams: SetURLSearchParams
}

/**
 * Admin product list filters, kept in the URL (shareable, survives reload, Back works).
 * Callbacks read the newest URL state from a ref so their identity is stable and several
 * updates in one tick compose instead of overwriting each other.
 */
export function useAdminProductFilters() {
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = useMemo(() => parseAdminProductFilters(searchParams), [searchParams])
  /** Bumped on "clear filters", so the search box can drop a draft still waiting on its debounce. */
  const [searchResetSignal, setSearchResetSignal] = useState(0)

  const latest = useRef<LatestUrlState>({ searchParams, setSearchParams })
  useLayoutEffect(() => {
    latest.current = { searchParams, setSearchParams }
  })

  const writeParams = useCallback((next: URLSearchParams, replace: boolean) => {
    latest.current = { ...latest.current, searchParams: next }
    latest.current.setSearchParams(next, { replace })
  }, [])

  const updateFilters = useCallback(
    (patch: AdminProductFilterPatch, options: UpdateOptions = {}) => {
      const next = applyAdminProductFilterPatch(
        parseAdminProductFilters(latest.current.searchParams),
        patch,
      )
      writeParams(toAdminProductSearchParams(next), options.replace ?? false)
    },
    [writeParams],
  )

  /** Resets search and facets; the sort order is kept. */
  const clearFilters = useCallback(() => {
    const existing = parseAdminProductFilters(latest.current.searchParams)
    writeParams(
      toAdminProductSearchParams({ ...EMPTY_ADMIN_PRODUCT_FILTERS, sort: existing.sort }),
      false,
    )
    setSearchResetSignal((signal) => signal + 1)
  }, [writeParams])

  return {
    filters,
    updateFilters,
    clearFilters,
    searchResetSignal,
    activeCount: countActiveAdminProductFilters(filters),
  }
}

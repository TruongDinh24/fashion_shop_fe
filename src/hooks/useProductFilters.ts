import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams, type SetURLSearchParams } from 'react-router'
import {
  applyFilterPatch,
  countActiveFilters,
  EMPTY_FILTERS,
  parseFilters,
  toSearchParams,
} from '@/lib/catalogQuery'
import type { FilterPatch, ProductFilters } from '@/types/catalog'

interface UpdateOptions {
  replace?: boolean
}

interface LatestUrlState {
  searchParams: URLSearchParams
  setSearchParams: SetURLSearchParams
}

export function useProductFilters() {
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = useMemo(() => parseFilters(searchParams), [searchParams])
  /** Bumped when the search text is cleared, so the search box can drop a pending draft. */
  const [searchResetSignal, setSearchResetSignal] = useState(0)

  // Callbacks read the newest URL state from a ref, so their identity never changes and
  // they are safe to list in effect dependency arrays. The ref is synced in a layout effect
  // (before any child/parent passive effect) and also advanced on every write, so several
  // updates in one tick compose instead of overwriting each other.
  const latest = useRef<LatestUrlState>({ searchParams, setSearchParams })
  useLayoutEffect(() => {
    latest.current = { searchParams, setSearchParams }
  })

  const writeParams = useCallback((next: URLSearchParams, replace: boolean) => {
    latest.current = { ...latest.current, searchParams: next }
    latest.current.setSearchParams(next, { replace })
  }, [])

  const updateFilters = useCallback(
    (patch: FilterPatch, options: UpdateOptions = {}) => {
      const next = applyFilterPatch(parseFilters(latest.current.searchParams), patch)
      writeParams(toSearchParams(next), options.replace ?? false)
    },
    [writeParams],
  )

  /** Resets facet filters and keeps sort; the search query is kept unless `includeSearch` is set. */
  const clearFilters = useCallback(
    (includeSearch = false) => {
      const existing = parseFilters(latest.current.searchParams)
      const cleared: ProductFilters = {
        ...EMPTY_FILTERS,
        q: includeSearch ? '' : existing.q,
        sort: existing.sort,
      }
      writeParams(toSearchParams(cleared), false)
      if (includeSearch) {
        setSearchResetSignal((signal) => signal + 1)
      }
    },
    [writeParams],
  )

  return {
    filters,
    updateFilters,
    clearFilters,
    searchResetSignal,
    activeCount: countActiveFilters(filters),
  }
}

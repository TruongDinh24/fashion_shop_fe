import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams, type SetURLSearchParams } from 'react-router'
import {
  applyAdminOrderFilterPatch,
  countActiveAdminOrderFilters,
  EMPTY_ADMIN_ORDER_FILTERS,
  parseAdminOrderFilters,
  toAdminOrderSearchParams,
} from '@/lib/adminOrderQuery'
import type { AdminOrderFilterPatch } from '@/types/adminOrder'

interface UpdateOptions {
  replace?: boolean
}

interface LatestUrlState {
  searchParams: URLSearchParams
  setSearchParams: SetURLSearchParams
}

/**
 * Admin order list filters, kept in the URL (same pattern as useAdminProductFilters).
 * Callbacks read the newest URL state from a ref so several updates in one tick compose.
 */
export function useAdminOrderFilters() {
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = useMemo(() => parseAdminOrderFilters(searchParams), [searchParams])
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
    (patch: AdminOrderFilterPatch, options: UpdateOptions = {}) => {
      const next = applyAdminOrderFilterPatch(
        parseAdminOrderFilters(latest.current.searchParams),
        patch,
      )
      writeParams(toAdminOrderSearchParams(next), options.replace ?? false)
    },
    [writeParams],
  )

  /** Resets search, status and dates; the sort order is kept. */
  const clearFilters = useCallback(() => {
    const existing = parseAdminOrderFilters(latest.current.searchParams)
    writeParams(
      toAdminOrderSearchParams({ ...EMPTY_ADMIN_ORDER_FILTERS, sort: existing.sort }),
      false,
    )
    setSearchResetSignal((signal) => signal + 1)
  }, [writeParams])

  return {
    filters,
    updateFilters,
    clearFilters,
    searchResetSignal,
    activeCount: countActiveAdminOrderFilters(filters),
  }
}

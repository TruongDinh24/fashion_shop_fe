import { create } from 'zustand'
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware'
import { CART_STORAGE_KEY, CART_STORAGE_VERSION, MIN_QTY } from '@/constants/cart'
import {
  addLine,
  applyStockLimits,
  clampQuantity,
  getItemCount,
  getLineMax,
  getSubtotal,
  removeLine,
  removeLines,
  removeOrderedLines,
  setLineQuantity,
} from '@/lib/cart'
import {
  cartLineSchema,
  storedCartEnvelopeSchema,
  type CartLine,
  type PersistedCart,
} from '@/schemas/cart'
import type { OrderItemInput, StockLimit } from '@/types/order'

interface CartState {
  lines: CartLine[]
  isOpen: boolean
  addItem: (line: CartLine) => void
  updateQuantity: (variantId: string, quantity: number) => void
  removeItem: (variantId: string) => void
  /** Removes several lines at once (lines the server refused). */
  removeItems: (variantIds: readonly string[]) => void
  /** Lowers lines to the stock the server reported. */
  applyStockLimits: (limits: readonly StockLimit[]) => void
  /** Removes exactly what a placed order contained; lines added meanwhile are kept. */
  removeOrderedItems: (ordered: readonly OrderItemInput[]) => void
  clear: () => void
  open: () => void
  close: () => void
  setOpen: (open: boolean) => void
}

/** Storage can throw (private mode, quota, blocked site data): every access is guarded. */
const safeLocalStorage: StateStorage = {
  getItem: (name) => {
    try {
      return window.localStorage.getItem(name)
    } catch {
      return null
    }
  },
  setItem: (name, value) => {
    try {
      window.localStorage.setItem(name, value)
    } catch {
      // Persistence is a convenience; the in-memory cart still works.
    }
  },
  removeItem: (name) => {
    try {
      window.localStorage.removeItem(name)
    } catch {
      // Nothing to clean up when storage is unavailable.
    }
  },
}

/**
 * Whatever zustand read back from localStorage. Zustand types it as untyped data (it can be
 * anything a user or an older build wrote), so it is only ever handed to zod, never read directly.
 */
type StoredCartInput = Parameters<typeof storedCartEnvelopeSchema.safeParse>[0]

/** Keeps every valid line (first one wins per variant, quantity clamped); drops the rest. */
function sanitizePersisted(persisted: StoredCartInput): PersistedCart {
  const envelope = storedCartEnvelopeSchema.safeParse(persisted)
  if (!envelope.success) {
    return { lines: [] }
  }

  const seen = new Set<string>()
  const lines = envelope.data.lines.flatMap((raw): CartLine[] => {
    const parsed = cartLineSchema.safeParse(raw)
    if (!parsed.success || seen.has(parsed.data.variantId)) {
      return []
    }
    const line = parsed.data
    const max = getLineMax(line)
    if (max < MIN_QTY) {
      return []
    }
    seen.add(line.variantId)
    return [{ ...line, quantity: clampQuantity(line.quantity, max) }]
  })
  return { lines }
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      addItem: (line) => set((state) => ({ lines: addLine(state.lines, line) })),
      updateQuantity: (variantId, quantity) =>
        set((state) => ({ lines: setLineQuantity(state.lines, variantId, quantity) })),
      removeItem: (variantId) => set((state) => ({ lines: removeLine(state.lines, variantId) })),
      removeItems: (variantIds) =>
        set((state) => ({ lines: removeLines(state.lines, variantIds) })),
      applyStockLimits: (limits) =>
        set((state) => ({ lines: applyStockLimits(state.lines, limits) })),
      removeOrderedItems: (ordered) =>
        set((state) => ({ lines: removeOrderedLines(state.lines, ordered) })),
      clear: () => set({ lines: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      setOpen: (isOpen) => set({ isOpen }),
    }),
    {
      name: CART_STORAGE_KEY,
      version: CART_STORAGE_VERSION,
      storage: createJSONStorage(() => safeLocalStorage),
      // Only the lines survive a reload; the drawer always starts closed.
      partialize: (state): PersistedCart => ({ lines: state.lines }),
      // No older versions exist yet: anything unknown is validated and otherwise dropped.
      migrate: (persisted) => sanitizePersisted(persisted),
      merge: (persisted, current) => ({ ...current, ...sanitizePersisted(persisted) }),
    },
  ),
)

/**
 * Cross-tab sync: another tab wrote the cart, so re-read it. Registered once per page load;
 * the `storage` event never fires in the tab that made the change, so this cannot loop.
 */
function handleStorageEvent(event: StorageEvent): void {
  // `key === null` means the other tab cleared all storage.
  if (event.key === CART_STORAGE_KEY || event.key === null) {
    void useCartStore.persist.rehydrate()
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', handleStorageEvent)
  // Dev only: a hot-reloaded store must not leave its old listener behind.
  import.meta.hot?.dispose(() => window.removeEventListener('storage', handleStorageEvent))
}

export const selectCartLines = (state: CartState): CartLine[] => state.lines
export const selectCartItemCount = (state: CartState): number => getItemCount(state.lines)
export const selectCartSubtotal = (state: CartState): number => getSubtotal(state.lines)
export const selectCartIsOpen = (state: CartState): boolean => state.isOpen

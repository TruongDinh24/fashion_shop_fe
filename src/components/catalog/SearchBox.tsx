import { Search, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/input'
import { SEARCH_DEBOUNCE_MS, SEARCH_MAX_LENGTH } from '@/constants/catalog'
import { useDebounce } from '@/hooks/useDebounce'

interface SearchBoxProps {
  value: string
  onSearch: (query: string) => void
  /** Accessible label; defaults to the shopper catalog text. */
  label?: string
  placeholder?: string
  /**
   * Bump to discard the draft and show `value` again. "Clear filters" can leave `value` unchanged
   * (it is already empty) while a draft is still waiting on the debounce; without this signal the
   * debounce would re-apply the text right after the clear.
   */
  resetSignal?: number
}

export function SearchBox({ value, onSearch, label, placeholder, resetSignal }: SearchBoxProps) {
  const { t } = useTranslation()
  const [draft, setDraft] = useState(value)
  const inputRef = useRef<HTMLInputElement>(null)
  const lastCommitted = useRef(value)
  const debouncedDraft = useDebounce(draft.trim(), SEARCH_DEBOUNCE_MS)

  // Commit only when the debounced draft differs from what the URL already holds.
  useEffect(() => {
    if (debouncedDraft !== value) {
      lastCommitted.current = debouncedDraft
      onSearch(debouncedDraft)
    }
    // `value` is intentionally omitted: external URL changes are handled by the effect below.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedDraft])

  // Mirror only changes that did not come from this input (back button, clear filters).
  useEffect(() => {
    if (value !== lastCommitted.current) {
      lastCommitted.current = value
      setDraft(value)
    }
  }, [value])

  // An explicit reset wins over the draft; changing `draft` restarts the debounce, which
  // cancels the pending commit.
  const lastResetSignal = useRef(resetSignal)
  useEffect(() => {
    if (resetSignal !== lastResetSignal.current) {
      lastResetSignal.current = resetSignal
      lastCommitted.current = value
      setDraft(value)
    }
  }, [resetSignal, value])

  return (
    <div className="relative w-full" data-testid="search-box">
      <Search
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden
      />
      <Input
        ref={inputRef}
        type="search"
        name="q"
        value={draft}
        maxLength={SEARCH_MAX_LENGTH}
        aria-label={label ?? t('catalog.search.label')}
        placeholder={placeholder ?? t('catalog.search.placeholder')}
        data-testid="search-input"
        onChange={(event) => setDraft(event.target.value)}
        className="h-10 pr-9 pl-9 [&::-webkit-search-cancel-button]:hidden"
      />
      {draft ? (
        <button
          type="button"
          aria-label={t('catalog.search.clear')}
          data-testid="search-clear"
          onClick={() => {
            setDraft('')
            inputRef.current?.focus()
          }}
          className="absolute top-1/2 right-2 grid size-6 -translate-y-1/2 place-items-center rounded text-muted-foreground hover:text-foreground"
        >
          <X className="size-4" aria-hidden />
        </button>
      ) : null}
    </div>
  )
}

import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface OptionButtonProps {
  label: string
  selected: boolean
  onToggle: () => void
  testId: string
  indented?: boolean
}

/** Single-select list row. Clicking the selected row clears the selection. */
export function OptionButton({ label, selected, onToggle, testId, indented }: OptionButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      data-testid={testId}
      onClick={onToggle}
      className={cn(
        'flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-sm outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50',
        indented && 'pl-6 text-muted-foreground',
        selected && 'bg-muted font-semibold text-foreground',
      )}
    >
      <span>{label}</span>
      {selected ? <Check className="size-4 text-accent" aria-hidden /> : null}
    </button>
  )
}

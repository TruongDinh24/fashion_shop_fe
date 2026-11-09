import { cn } from '@/lib/utils'

export interface SizeOption {
  size: string
  available: boolean
}

interface SizeSelectorProps {
  sizes: readonly SizeOption[]
  selected: string | null
  groupLabel: string
  unavailableLabel: string
  /** When false the sizes are a plain list: no buttons, no selected state. */
  selectable: boolean
  onSelect: (size: string) => void
}

const SIZE_BASE_CLASS =
  'inline-block min-w-12 rounded-md border px-3 py-2.5 text-center text-sm font-semibold'

const UNAVAILABLE_CLASS = 'border-dashed text-muted-foreground line-through opacity-50'

export function SizeSelector({
  sizes,
  selected,
  groupLabel,
  unavailableLabel,
  selectable,
  onSelect,
}: SizeSelectorProps) {
  return (
    <ul aria-label={groupLabel} data-testid="size-selector" className="flex flex-wrap gap-2">
      {sizes.map(({ size, available }) => {
        const isSelected = selectable && selected === size
        const label = available ? size : `${size}, ${unavailableLabel}`

        return (
          <li key={size}>
            {selectable ? (
              <button
                type="button"
                aria-pressed={isSelected}
                aria-label={label}
                disabled={!available}
                data-testid={`size-option-${size}`}
                onClick={() => onSelect(size)}
                className={cn(
                  SIZE_BASE_CLASS,
                  'outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50',
                  isSelected
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border bg-card hover:border-foreground',
                  !available && `cursor-not-allowed hover:border-border ${UNAVAILABLE_CLASS}`,
                )}
              >
                {size}
              </button>
            ) : (
              <span
                aria-label={label}
                data-testid={`size-option-${size}`}
                className={cn(SIZE_BASE_CLASS, 'border-border bg-card', !available && UNAVAILABLE_CLASS)}
              >
                {size}
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}

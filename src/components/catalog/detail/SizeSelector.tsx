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
  onSelect: (size: string) => void
}

export function SizeSelector({
  sizes,
  selected,
  groupLabel,
  unavailableLabel,
  onSelect,
}: SizeSelectorProps) {
  return (
    <div role="group" aria-label={groupLabel} data-testid="size-selector" className="flex flex-wrap gap-2">
      {sizes.map(({ size, available }) => {
        const isSelected = selected === size

        return (
          <button
            key={size}
            type="button"
            aria-pressed={isSelected}
            aria-label={available ? size : `${size}, ${unavailableLabel}`}
            disabled={!available}
            data-testid={`size-option-${size}`}
            onClick={() => onSelect(size)}
            className={cn(
              'min-w-12 rounded-md border px-3 py-2.5 text-sm font-semibold outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50',
              isSelected
                ? 'border-foreground bg-foreground text-background'
                : 'border-border bg-card hover:border-foreground',
              !available &&
                'cursor-not-allowed border-dashed text-muted-foreground line-through opacity-50 hover:border-border',
            )}
          >
            {size}
          </button>
        )
      })}
    </div>
  )
}

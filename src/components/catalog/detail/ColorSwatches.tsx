import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface ColorOption {
  code: string
  label: string
  hex: string
  available: boolean
}

interface ColorSwatchesProps {
  colors: readonly ColorOption[]
  selected: string | null
  groupLabel: string
  unavailableLabel: string
  onSelect: (code: string) => void
}

export function ColorSwatches({
  colors,
  selected,
  groupLabel,
  unavailableLabel,
  onSelect,
}: ColorSwatchesProps) {
  return (
    <div role="group" aria-label={groupLabel} data-testid="color-swatches" className="flex flex-wrap gap-3">
      {colors.map((color) => {
        const isSelected = selected === color.code

        return (
          <button
            key={color.code}
            type="button"
            aria-pressed={isSelected}
            aria-label={color.available ? color.label : `${color.label}, ${unavailableLabel}`}
            title={color.label}
            disabled={!color.available}
            data-testid={`color-swatch-${color.code}`}
            onClick={() => onSelect(color.code)}
            className={cn(
              'relative grid size-10 place-items-center overflow-hidden rounded-full border border-border outline-none ring-offset-2 transition-shadow focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40',
              isSelected && 'ring-2 ring-foreground',
            )}
            style={{ backgroundColor: color.hex }}
          >
            {isSelected ? <Check className="size-4 mix-blend-difference text-white" aria-hidden /> : null}
            {color.available ? null : (
              <span aria-hidden className="absolute h-px w-[140%] rotate-45 bg-foreground" />
            )}
          </button>
        )
      })}
    </div>
  )
}

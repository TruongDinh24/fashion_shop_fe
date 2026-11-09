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
  /** When false the swatches are a plain list: no buttons, no selected state. */
  selectable: boolean
  onSelect: (code: string) => void
}

const SWATCH_BASE_CLASS =
  'relative grid size-10 place-items-center overflow-hidden rounded-full border border-border'

export function ColorSwatches({
  colors,
  selected,
  groupLabel,
  unavailableLabel,
  selectable,
  onSelect,
}: ColorSwatchesProps) {
  return (
    <ul aria-label={groupLabel} data-testid="color-swatches" className="flex flex-wrap gap-3">
      {colors.map((color) => {
        const isSelected = selectable && selected === color.code
        const label = color.available ? color.label : `${color.label}, ${unavailableLabel}`
        const slash = color.available ? null : (
          <span aria-hidden className="absolute h-px w-[140%] rotate-45 bg-foreground" />
        )

        return (
          <li key={color.code}>
            {selectable ? (
              <button
                type="button"
                aria-pressed={isSelected}
                aria-label={label}
                title={color.label}
                disabled={!color.available}
                data-testid={`color-swatch-${color.code}`}
                onClick={() => onSelect(color.code)}
                className={cn(
                  SWATCH_BASE_CLASS,
                  'outline-none ring-offset-2 transition-shadow focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40',
                  isSelected && 'ring-2 ring-foreground',
                )}
                style={{ backgroundColor: color.hex }}
              >
                {isSelected ? (
                  <Check className="size-4 mix-blend-difference text-white" aria-hidden />
                ) : null}
                {slash}
              </button>
            ) : (
              <span
                role="img"
                aria-label={label}
                title={color.label}
                data-testid={`color-swatch-${color.code}`}
                className={cn(SWATCH_BASE_CLASS, !color.available && 'opacity-40')}
                style={{ backgroundColor: color.hex }}
              >
                {slash}
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}

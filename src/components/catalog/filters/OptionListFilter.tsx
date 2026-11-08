import { FilterSection } from '@/components/catalog/filters/FilterSection'
import { OptionButton } from '@/components/catalog/filters/OptionButton'
import type { NamedSlug } from '@/schemas/catalog'

interface OptionListFilterProps {
  title: string
  name: string
  options: readonly NamedSlug[]
  selected: string
  onSelect: (slug: string) => void
}

export function OptionListFilter({
  title,
  name,
  options,
  selected,
  onSelect,
}: OptionListFilterProps) {
  if (options.length === 0) {
    return null
  }

  return (
    <FilterSection title={title} testId={`filter-${name}`}>
      <div className="flex flex-col gap-0.5">
        {options.map((option) => (
          <OptionButton
            key={option.slug}
            label={option.name}
            selected={selected === option.slug}
            testId={`filter-${name}-${option.slug}`}
            onToggle={() => onSelect(selected === option.slug ? '' : option.slug)}
          />
        ))}
      </div>
    </FilterSection>
  )
}

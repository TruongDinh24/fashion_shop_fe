import { useTranslation } from 'react-i18next'
import { FilterSection } from '@/components/catalog/filters/FilterSection'
import { OptionButton } from '@/components/catalog/filters/OptionButton'
import type { CategoryNode } from '@/schemas/catalog'

interface CategoryFilterProps {
  categories: readonly CategoryNode[]
  selected: string
  onSelect: (slug: string) => void
}

function isBranchActive(node: CategoryNode, selected: string): boolean {
  return node.slug === selected || node.children.some((child) => child.slug === selected)
}

export function CategoryFilter({ categories, selected, onSelect }: CategoryFilterProps) {
  const { t } = useTranslation()

  if (categories.length === 0) {
    return null
  }

  return (
    <FilterSection title={t('catalog.filters.category')} testId="filter-category">
      <div className="flex flex-col gap-0.5">
        {categories.map((node) => (
          <div key={node.slug} className="flex flex-col gap-0.5">
            <OptionButton
              label={node.name}
              selected={node.slug === selected}
              testId={`filter-category-${node.slug}`}
              onToggle={() => onSelect(node.slug === selected ? '' : node.slug)}
            />
            {isBranchActive(node, selected)
              ? node.children.map((child) => (
                  <OptionButton
                    key={child.slug}
                    indented
                    label={child.name}
                    selected={child.slug === selected}
                    testId={`filter-category-${child.slug}`}
                    onToggle={() => onSelect(child.slug === selected ? node.slug : child.slug)}
                  />
                ))
              : null}
          </div>
        ))}
      </div>
    </FilterSection>
  )
}

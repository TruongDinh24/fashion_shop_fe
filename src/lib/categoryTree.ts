import type { AdminCategory } from '@/schemas/admin/category'

/**
 * The API returns a flat list ordered by `sortOrder`. Rows are regrouped so every sub-category
 * follows its parent (two levels at most); a category whose parent is missing stays visible at the end.
 */
export function buildCategoryRows(categories: readonly AdminCategory[]): AdminCategory[] {
  const topLevel = categories.filter((category) => category.parentId === null)
  const knownIds = new Set(categories.map((category) => category.id))

  const grouped = topLevel.flatMap((parent) => [
    parent,
    ...categories.filter((category) => category.parentId === parent.id),
  ])
  const orphans = categories.filter(
    (category) => category.parentId !== null && !knownIds.has(category.parentId),
  )

  return [...grouped, ...orphans]
}

/** A parent must be a top-level category and can not be the category being edited. */
export function getParentCandidates(
  categories: readonly AdminCategory[],
  editing: AdminCategory | null,
): AdminCategory[] {
  return categories.filter(
    (category) => category.parentId === null && category.id !== editing?.id,
  )
}

/** A category that already has sub-categories can not itself get a parent (third level). */
export function isParentLocked(editing: AdminCategory | null): boolean {
  return editing !== null && editing.childCount > 0
}

export const ELLIPSIS = 'ellipsis' as const

export type PageItem = number | typeof ELLIPSIS

const SIBLING_COUNT = 1

/** First, last and current±1 pages, with ellipses where pages are skipped. */
export function getPageItems(current: number, total: number): PageItem[] {
  const pages = new Set<number>([1, total])
  for (let page = current - SIBLING_COUNT; page <= current + SIBLING_COUNT; page += 1) {
    if (page >= 1 && page <= total) {
      pages.add(page)
    }
  }

  const sorted = [...pages].sort((a, b) => a - b)
  return sorted.flatMap((page, index): PageItem[] => {
    const previous = sorted[index - 1]
    return previous !== undefined && page - previous > 1 ? [ELLIPSIS, page] : [page]
  })
}

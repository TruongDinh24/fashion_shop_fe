import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { ELLIPSIS, getPageItems } from '@/lib/pagination'
import type { Pagination as PaginationData } from '@/schemas/catalog'

interface PaginationProps {
  pagination: PaginationData
  /** Current page from the URL, so the highlight never lags behind placeholder data. */
  currentPage: number
  onPageChange: (page: number) => void
}

export function Pagination({ pagination, currentPage, onPageChange }: PaginationProps) {
  const { t } = useTranslation()
  const { totalPages } = pagination
  const page = Math.min(currentPage, totalPages)

  if (totalPages <= 1) {
    return null
  }

  return (
    <nav
      aria-label={t('catalog.pagination.label')}
      data-testid="pagination"
      className="flex flex-col items-center gap-3"
    >
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="icon-lg"
          aria-label={t('catalog.pagination.previous')}
          data-testid="pagination-prev"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft aria-hidden />
        </Button>
        {getPageItems(page, totalPages).map((item, index) =>
          item === ELLIPSIS ? (
            <span key={`${ELLIPSIS}-${index}`} aria-hidden className="px-2 text-muted-foreground">
              …
            </span>
          ) : (
            <Button
              key={item}
              size="icon-lg"
              variant={item === page ? 'default' : 'ghost'}
              aria-label={t('catalog.pagination.goTo', { page: item })}
              aria-current={item === page ? 'page' : undefined}
              data-testid={`pagination-page-${item}`}
              onClick={() => onPageChange(item)}
            >
              {item}
            </Button>
          ),
        )}
        <Button
          variant="outline"
          size="icon-lg"
          aria-label={t('catalog.pagination.next')}
          data-testid="pagination-next"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          <ChevronRight aria-hidden />
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">
        {t('catalog.pagination.page', { page, total: totalPages })}
      </p>
    </nav>
  )
}

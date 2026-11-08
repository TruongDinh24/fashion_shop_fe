import { PRODUCT_IMAGE_ASPECT } from '@/constants/catalog'
import { cn } from '@/lib/utils'

export function ProductCardSkeleton() {
  return (
    <div data-testid="product-card-skeleton" className="flex animate-pulse flex-col gap-3">
      <div className={cn('rounded-md bg-muted', PRODUCT_IMAGE_ASPECT)} />
      <div className="flex flex-col gap-2">
        <div className="h-3 w-1/3 rounded bg-muted" />
        <div className="h-4 w-4/5 rounded bg-muted" />
        <div className="h-4 w-1/2 rounded bg-muted" />
      </div>
    </div>
  )
}

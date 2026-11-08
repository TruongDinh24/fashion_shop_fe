import { PRODUCT_IMAGE_ASPECT } from '@/constants/catalog'
import { cn } from '@/lib/utils'

export function ProductDetailSkeleton() {
  return (
    <div
      data-testid="product-detail-skeleton"
      aria-busy="true"
      className="grid animate-pulse gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14"
    >
      <div className={cn('rounded-md bg-muted', PRODUCT_IMAGE_ASPECT)} />
      <div className="flex flex-col gap-5">
        <div className="h-3 w-1/4 rounded bg-muted" />
        <div className="h-12 w-4/5 rounded bg-muted" />
        <div className="h-7 w-1/3 rounded bg-muted" />
        <div className="h-10 w-1/2 rounded bg-muted" />
        <div className="h-10 w-2/3 rounded bg-muted" />
        <div className="h-24 w-full rounded bg-muted" />
      </div>
    </div>
  )
}

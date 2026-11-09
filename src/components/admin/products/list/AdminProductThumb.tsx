import { ProductImage } from '@/components/catalog/ProductImage'
import { ADMIN_THUMB_SIZE_CLASS } from '@/constants/adminProductList'
import { cn } from '@/lib/utils'

interface AdminProductThumbProps {
  src: string | null
  alt: string
}

/** Small square preview; the placeholder keeps its accessible text but hides it visually. */
export function AdminProductThumb({ src, alt }: AdminProductThumbProps) {
  return (
    <div
      className={cn(
        ADMIN_THUMB_SIZE_CLASS,
        'shrink-0 overflow-hidden rounded-md border border-border bg-muted',
      )}
    >
      <ProductImage src={src} alt={alt} className="[&_span]:sr-only [&_svg]:size-5" />
    </div>
  )
}

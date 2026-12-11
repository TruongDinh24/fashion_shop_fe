import { Link } from 'react-router'
import { PriceDisplay } from '@/components/catalog/PriceDisplay'
import { ProductImage } from '@/components/catalog/ProductImage'
import { PRODUCT_IMAGE_ASPECT } from '@/constants/catalog'
import { productDetailPath } from '@/constants/routes'
import { cn } from '@/lib/utils'
import type { ProductListItem } from '@/schemas/catalog'

interface ProductCardProps {
  product: ProductListItem
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      to={productDetailPath(product.slug)}
      data-testid={`product-card-${product.slug}`}
      className="group flex flex-col gap-3 outline-none"
    >
      <div
        className={cn(
          'relative overflow-hidden rounded-xl bg-muted ring-offset-2 transition-shadow group-focus-visible:ring-2 group-focus-visible:ring-ring',
          PRODUCT_IMAGE_ASPECT,
        )}
      >
        <ProductImage
          src={product.thumbnailUrl}
          alt={product.name}
          className="transition-transform duration-300 group-hover:scale-105"
        />
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100"
        />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {product.brand.name}
        </span>
        <h3 className="line-clamp-2 text-sm font-medium leading-snug group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-4">
          {product.name}
        </h3>
        <PriceDisplay min={product.priceMin} max={product.priceMax} className="text-base font-bold" />
      </div>
    </Link>
  )
}

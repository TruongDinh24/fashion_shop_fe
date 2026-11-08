import { ProductCard } from '@/components/catalog/ProductCard'
import { ProductCardSkeleton } from '@/components/catalog/ProductCardSkeleton'
import { SKELETON_CARD_COUNT } from '@/constants/catalog'
import type { ProductListItem } from '@/schemas/catalog'

const GRID_CLASSES = 'grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 xl:grid-cols-4'

interface ProductGridProps {
  products: readonly ProductListItem[]
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div data-testid="product-grid" className={GRID_CLASSES}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export function ProductGridSkeleton() {
  return (
    <div data-testid="product-grid-skeleton" aria-busy="true" className={GRID_CLASSES}>
      {Array.from({ length: SKELETON_CARD_COUNT }, (_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  )
}

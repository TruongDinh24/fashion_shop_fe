import { useTranslation } from 'react-i18next'
import { formatDateTime } from '@/lib/formatDate'
import { formatPrice } from '@/lib/formatPrice'
import type { AdminProductListViewProps } from '@/types/adminProductListView'
import { AdminProductRowActions } from './AdminProductRowActions'
import { AdminProductStatusBadge } from './AdminProductStatusBadge'
import { AdminProductThumb } from './AdminProductThumb'

/** Mobile layout (below md): one card per product instead of a wide table. */
export function AdminProductCards({
  items,
  language,
  onArchive,
  onRestore,
}: AdminProductListViewProps) {
  const { t } = useTranslation()

  return (
    <ul data-testid="admin-product-cards" className="flex flex-col gap-3">
      {items.map((product) => (
        <li
          key={product.id}
          data-testid={`admin-product-card-${product.id}`}
          className="flex gap-3 rounded-lg border border-border bg-card p-3"
        >
          <AdminProductThumb src={product.thumbnailUrl} alt={product.name} />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div className="flex items-start justify-between gap-2">
              <p className="min-w-0 break-words font-medium leading-snug">{product.name}</p>
              <AdminProductStatusBadge status={product.status} />
            </div>
            <p className="text-xs text-muted-foreground">
              {product.brand.name} · {product.category.name}
            </p>
            <p className="text-sm font-semibold tabular-nums">
              {formatPrice(product.basePrice, language)}
            </p>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-muted-foreground">
                {t('admin.products.list.columns.updatedAt')}:{' '}
                {formatDateTime(product.updatedAt, language)}
              </p>
              <AdminProductRowActions
                product={product}
                onArchive={onArchive}
                onRestore={onRestore}
              />
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}

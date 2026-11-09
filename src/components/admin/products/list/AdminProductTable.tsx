import { useTranslation } from 'react-i18next'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatDateTime } from '@/lib/formatDate'
import { formatPrice } from '@/lib/formatPrice'
import type { AdminProductListViewProps } from '@/types/adminProductListView'
import { AdminProductRowActions } from './AdminProductRowActions'
import { AdminProductStatusBadge } from './AdminProductStatusBadge'
import { AdminProductThumb } from './AdminProductThumb'

/** Desktop layout (md and up). Below md the card list is shown instead. */
export function AdminProductTable({
  items,
  language,
  onArchive,
  onRestore,
}: AdminProductListViewProps) {
  const { t } = useTranslation()

  return (
    <Table data-testid="admin-product-table">
      <TableHeader>
        <TableRow>
          <TableHead className="w-20">
            <span className="sr-only">{t('admin.products.list.columns.image')}</span>
          </TableHead>
          <TableHead>{t('admin.products.list.columns.name')}</TableHead>
          <TableHead>{t('admin.products.list.columns.brand')}</TableHead>
          <TableHead>{t('admin.products.list.columns.category')}</TableHead>
          <TableHead className="text-right">{t('admin.products.list.columns.price')}</TableHead>
          <TableHead>{t('admin.products.list.columns.status')}</TableHead>
          <TableHead>{t('admin.products.list.columns.updatedAt')}</TableHead>
          <TableHead className="w-28">
            <span className="sr-only">{t('admin.common.actions')}</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((product) => (
          <TableRow key={product.id} data-testid={`admin-product-row-${product.id}`}>
            <TableCell>
              <AdminProductThumb src={product.thumbnailUrl} alt={product.name} />
            </TableCell>
            <TableCell className="max-w-64">
              <p className="truncate font-medium">{product.name}</p>
              <p className="truncate text-xs text-muted-foreground">{product.slug}</p>
            </TableCell>
            <TableCell>{product.brand.name}</TableCell>
            <TableCell>{product.category.name}</TableCell>
            <TableCell className="text-right tabular-nums">
              {formatPrice(product.basePrice, language)}
            </TableCell>
            <TableCell>
              <AdminProductStatusBadge status={product.status} />
            </TableCell>
            <TableCell className="whitespace-nowrap text-muted-foreground">
              {formatDateTime(product.updatedAt, language)}
            </TableCell>
            <TableCell>
              <AdminProductRowActions
                product={product}
                onArchive={onArchive}
                onRestore={onRestore}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

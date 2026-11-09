import { Archive, ArchiveRestore, Pencil } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Button, buttonVariants } from '@/components/ui/button'
import { adminProductEditPath } from '@/constants/routes'
import type { AdminProductListItem } from '@/schemas/admin/product'
import { cn } from '@/lib/utils'

interface AdminProductRowActionsProps {
  product: AdminProductListItem
  onArchive: (product: AdminProductListItem) => void
  onRestore: (product: AdminProductListItem) => void
}

export function AdminProductRowActions({
  product,
  onArchive,
  onRestore,
}: AdminProductRowActionsProps) {
  const { t } = useTranslation()
  const isArchived = product.status === 'archived'

  return (
    <div className="flex items-center gap-1">
      <Link
        to={adminProductEditPath(product.id)}
        aria-label={t('admin.products.list.actions.editNamed', { name: product.name })}
        data-testid={`admin-product-edit-${product.id}`}
        className={cn(buttonVariants({ variant: 'ghost', size: 'icon-lg' }))}
      >
        <Pencil aria-hidden />
      </Link>
      {isArchived ? (
        <Button
          variant="ghost"
          size="icon-lg"
          aria-label={t('admin.products.list.actions.restoreNamed', { name: product.name })}
          data-testid={`admin-product-restore-${product.id}`}
          onClick={() => onRestore(product)}
        >
          <ArchiveRestore aria-hidden />
        </Button>
      ) : (
        <Button
          variant="ghost"
          size="icon-lg"
          aria-label={t('admin.products.list.actions.archiveNamed', { name: product.name })}
          data-testid={`admin-product-archive-${product.id}`}
          onClick={() => onArchive(product)}
        >
          <Archive aria-hidden />
        </Button>
      )}
    </div>
  )
}

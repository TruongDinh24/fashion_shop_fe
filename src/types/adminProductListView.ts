import type { AdminProductListItem } from '@/schemas/admin/product'

/** Props shared by the desktop table and the mobile card list. */
export interface AdminProductListViewProps {
  items: readonly AdminProductListItem[]
  onArchive: (product: AdminProductListItem) => void
  onRestore: (product: AdminProductListItem) => void
}

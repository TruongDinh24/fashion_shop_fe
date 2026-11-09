import type { Language } from '@/constants/i18n'
import type { AdminProductListItem } from '@/schemas/admin/product'

/** Props shared by the desktop table and the mobile card list. */
export interface AdminProductListViewProps {
  items: readonly AdminProductListItem[]
  language: Language
  onArchive: (product: AdminProductListItem) => void
  onRestore: (product: AdminProductListItem) => void
}

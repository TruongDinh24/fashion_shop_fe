import { useTranslation } from 'react-i18next'
import { AdminErrorState } from '@/components/admin/AdminErrorState'

interface AdminProductListErrorProps {
  error: Error
  onRetry: () => void
}

export function AdminProductListError({ error, onRetry }: AdminProductListErrorProps) {
  const { t } = useTranslation()

  return (
    <AdminErrorState
      error={error}
      title={t('admin.products.list.error.title')}
      onRetry={onRetry}
      testId="admin-product-list-error"
    />
  )
}

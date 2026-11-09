import { useTranslation } from 'react-i18next'
import { Badge } from '@/components/ui/badge'
import type { AdminProductStatus } from '@/constants/admin'
import { ADMIN_STATUS_BADGE_VARIANT, ADMIN_STATUS_LABEL_KEYS } from '@/constants/adminProductList'

interface AdminProductStatusBadgeProps {
  status: AdminProductStatus
}

export function AdminProductStatusBadge({ status }: AdminProductStatusBadgeProps) {
  const { t } = useTranslation()

  return (
    <Badge variant={ADMIN_STATUS_BADGE_VARIANT[status]} data-testid={`admin-status-${status}`}>
      {t(ADMIN_STATUS_LABEL_KEYS[status])}
    </Badge>
  )
}

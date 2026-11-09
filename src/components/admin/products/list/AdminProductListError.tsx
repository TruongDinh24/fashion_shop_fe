import { Copy, TriangleAlert } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { StateMessage } from '@/components/catalog/StateMessage'
import { Button } from '@/components/ui/button'
import { ApiError } from '@/lib/apiClient'
import { formatErrorDetails, getAdminErrorKey, getErrorRequestId } from '@/lib/adminErrors'

interface AdminProductListErrorProps {
  error: Error
  onRetry: () => void
}

export function AdminProductListError({ error, onRetry }: AdminProductListErrorProps) {
  const { t } = useTranslation()
  const requestId = getErrorRequestId(error)

  async function copyDetails() {
    if (!(error instanceof ApiError)) {
      return
    }
    try {
      await navigator.clipboard.writeText(formatErrorDetails(error))
      toast.success(t('admin.common.errorDetailsCopied'))
    } catch {
      toast.error(t('admin.errors.generic'))
    }
  }

  return (
    <div data-testid="admin-product-list-error" className="flex flex-col items-center gap-2">
      <StateMessage
        testId="admin-product-list-error-message"
        icon={TriangleAlert}
        title={t('admin.products.list.error.title')}
        description={t(getAdminErrorKey(error))}
        actionLabel={t('admin.common.retry')}
        onAction={onRetry}
      />
      {requestId ? (
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground">
          <span>
            {t('admin.common.requestId')}: <code>{requestId}</code>
          </span>
          <Button
            variant="ghost"
            size="sm"
            data-testid="admin-copy-error-details"
            onClick={() => void copyDetails()}
          >
            <Copy aria-hidden />
            {t('admin.common.copyErrorDetails')}
          </Button>
        </div>
      ) : null}
    </div>
  )
}

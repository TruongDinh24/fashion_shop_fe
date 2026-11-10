import { Copy, TriangleAlert } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { StateMessage } from '@/components/catalog/StateMessage'
import { Button } from '@/components/ui/button'
import { ApiError } from '@/lib/apiClient'
import { formatErrorDetails, getAdminErrorKey, getErrorRequestId } from '@/lib/adminErrors'

interface AdminErrorStateProps {
  error: Error
  title: string
  onRetry: () => void
  testId: string
}

/** Failed admin query: translated reason, retry, and the request id with a "copy details" button. */
export function AdminErrorState({ error, title, onRetry, testId }: AdminErrorStateProps) {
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
    <div data-testid={testId} className="flex flex-col items-center gap-2">
      <StateMessage
        testId={`${testId}-message`}
        icon={TriangleAlert}
        title={title}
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

import { Copy } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { ApiError } from '@/lib/apiClient'
import { formatErrorDetails, getAdminErrorKey, getErrorRequestId } from '@/lib/adminErrors'

interface SaveErrorBannerProps {
  error: Error
  testId: string
}

/** Translated error plus the "copy error details" affordance backend needs to trace a failure. */
export function SaveErrorBanner({ error, testId }: SaveErrorBannerProps) {
  const { t } = useTranslation()
  const requestId = getErrorRequestId(error)

  async function copyDetails(): Promise<void> {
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
    <div
      role="alert"
      data-testid={testId}
      className="space-y-2 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive"
    >
      <p>{t(getAdminErrorKey(error))}</p>
      {requestId ? (
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span>
            {t('admin.common.requestId')}: <code>{requestId}</code>
          </span>
          <Button type="button" variant="ghost" size="xs" onClick={copyDetails}>
            <Copy aria-hidden />
            {t('admin.common.copyErrorDetails')}
          </Button>
        </div>
      ) : null}
    </div>
  )
}

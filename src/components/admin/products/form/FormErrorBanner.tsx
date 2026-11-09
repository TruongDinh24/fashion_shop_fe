import { Copy } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { formatErrorDetails, getAdminErrorKey, getErrorRequestId } from '@/lib/adminErrors'
import { ApiError } from '@/lib/apiClient'

interface FormErrorBannerProps {
  error: Error
}

/** Branches on the error code (via the key), never on the server message. */
export function FormErrorBanner({ error }: FormErrorBannerProps) {
  const { t } = useTranslation()
  const requestId = getErrorRequestId(error)
  const details = error instanceof ApiError ? error.details : []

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
    <div
      role="alert"
      data-testid="product-form-error"
      className="space-y-2 border-2 border-destructive bg-destructive/10 p-4 text-sm"
    >
      <p className="font-medium text-destructive">{t(getAdminErrorKey(error))}</p>
      {details.length > 0 ? (
        <ul className="list-disc space-y-0.5 pl-5 text-xs">
          {details.map((detail) => (
            <li key={`${detail.path}:${detail.message}`}>
              {detail.path !== '' ? <code>{detail.path}</code> : null}
              {detail.path !== '' ? ': ' : null}
              {detail.message}
            </li>
          ))}
        </ul>
      ) : null}
      {requestId ? (
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span>
            {t('admin.common.requestId')}: <code>{requestId}</code>
          </span>
          <Button type="button" variant="outline" size="xs" onClick={copyDetails}>
            <Copy />
            {t('admin.common.copyErrorDetails')}
          </Button>
        </div>
      ) : null}
    </div>
  )
}

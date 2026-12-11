import { Copy } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { PRODUCT_IMPORT_I18N_PARAMS } from '@/constants/adminProductImportI18n'
import { formatErrorDetails, getErrorRequestId } from '@/lib/adminErrors'
import {
  getImportErrorKey,
  hasImportDetailTable,
  remainingProblemCount,
  splitImportDetails,
} from '@/lib/adminProductImport'
import { ApiError } from '@/lib/apiClient'
import { ImportErrorTable } from './ImportErrorTable'

interface ImportErrorPanelProps {
  error: Error
}

/** Branches on `error.code` (through the key), never on the server message. */
export function ImportErrorPanel({ error }: ImportErrorPanelProps) {
  const { t } = useTranslation()
  const requestId = getErrorRequestId(error)
  const showTable = hasImportDetailTable(error)
  const { rows, truncation } =
    error instanceof ApiError ? splitImportDetails(error.details) : splitImportDetails([])
  const problemCount = truncation ? truncation.total : rows.length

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
      data-testid="product-import-error"
      className="space-y-3 border-2 border-destructive bg-destructive/10 p-4 text-sm"
    >
      <p className="font-medium text-destructive">
        {t(getImportErrorKey(error), PRODUCT_IMPORT_I18N_PARAMS)}
      </p>
      {showTable ? (
        <>
          <p data-testid="product-import-error-count" className="font-medium">
            {t('admin.products.import.errorPanel.title', { count: problemCount })}
          </p>
          <ImportErrorTable rows={rows} />
          {truncation ? (
            <p data-testid="product-import-error-more" className="text-muted-foreground">
              {t('admin.products.import.errorPanel.more', {
                count: remainingProblemCount(truncation),
              })}
            </p>
          ) : null}
        </>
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

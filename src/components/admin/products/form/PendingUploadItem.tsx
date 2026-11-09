import { RotateCw, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { UPLOAD_ITEM_STATUS } from '@/constants/adminProductForm'
import type { UploadItem } from '@/hooks/admin/useImageUploads'
import { cn } from '@/lib/utils'
import { GalleryThumb } from './GalleryThumb'

const STATUS_LABEL_KEYS = {
  [UPLOAD_ITEM_STATUS.QUEUED]: 'admin.products.upload.statusQueued',
  [UPLOAD_ITEM_STATUS.UPLOADING]: 'admin.products.upload.statusUploading',
  [UPLOAD_ITEM_STATUS.FAILED]: 'admin.products.upload.statusFailed',
} as const

interface PendingUploadItemProps {
  item: UploadItem
  onRetry: (id: string) => void
  onRemove: (id: string) => void
}

/** Upload progress is indeterminate: `fetch` does not report bytes sent. */
export function PendingUploadItem({ item, onRetry, onRemove }: PendingUploadItemProps) {
  const { t } = useTranslation()
  const isFailed = item.status === UPLOAD_ITEM_STATUS.FAILED
  const isUploading = item.status === UPLOAD_ITEM_STATUS.UPLOADING

  return (
    <li
      data-testid="product-form-pending-upload"
      data-status={item.status}
      className={cn(
        'flex gap-3 border p-2',
        isFailed ? 'border-destructive' : 'border-border',
      )}
    >
      <GalleryThumb src={item.previewUrl} alt={item.file.name} className="size-16 shrink-0" />
      <div className="min-w-0 flex-1 space-y-1">
        <p className="truncate text-sm font-medium">{item.file.name}</p>
        <p
          role={isFailed ? 'alert' : 'status'}
          className={cn('text-xs', isFailed ? 'text-destructive' : 'text-muted-foreground')}
        >
          {isFailed && item.errorKey ? t(item.errorKey) : t(STATUS_LABEL_KEYS[item.status])}
        </p>
        {isUploading ? (
          <div className="h-1 w-full overflow-hidden bg-muted">
            <div className="h-full w-1/3 animate-pulse bg-accent" />
          </div>
        ) : null}
      </div>
      <div className="flex shrink-0 items-start gap-1">
        {isFailed ? (
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={t('admin.products.upload.retry')}
            onClick={() => onRetry(item.id)}
          >
            <RotateCw />
          </Button>
        ) : null}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={t('admin.products.upload.remove')}
          onClick={() => onRemove(item.id)}
        >
          <X />
        </Button>
      </div>
    </li>
  )
}

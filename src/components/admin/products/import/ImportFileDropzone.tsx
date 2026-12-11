import { FileSpreadsheet } from 'lucide-react'
import { useState, type ChangeEvent, type DragEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { PRODUCT_IMPORT_ACCEPT } from '@/constants/adminProductImport'
import { PRODUCT_IMPORT_I18N_PARAMS } from '@/constants/adminProductImportI18n'
import { formatFileSize } from '@/lib/formatFileSize'
import { cn } from '@/lib/utils'

interface ImportFileDropzoneProps {
  file: File | null
  disabled: boolean
  /** Translated reason the last picked file was rejected on the client. */
  errorMessage: string | null
  onFile: (file: File) => void
}

/** `accept=` only filters the picker; `validateImportFile` and the server do the real checks. */
export function ImportFileDropzone({
  file,
  disabled,
  errorMessage,
  onFile,
}: ImportFileDropzoneProps) {
  const { t } = useTranslation()
  const [isOver, setIsOver] = useState(false)

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const [picked] = Array.from(event.target.files ?? [])
    if (picked) {
      onFile(picked)
    }
    // Selecting the same file again must fire `change` again.
    event.target.value = ''
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault()
    setIsOver(false)
    const [dropped] = Array.from(event.dataTransfer.files)
    if (!disabled && dropped) {
      onFile(dropped)
    }
  }

  return (
    <div className="space-y-2">
      <label
        data-testid="product-import-dropzone"
        onDragOver={(event) => {
          event.preventDefault()
          setIsOver(true)
        }}
        onDragLeave={() => setIsOver(false)}
        onDrop={handleDrop}
        className={cn(
          'flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 border-2 border-dashed border-border p-4 text-center text-sm transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50',
          isOver && 'border-accent bg-accent/10',
          disabled && 'cursor-not-allowed opacity-50',
        )}
      >
        <FileSpreadsheet aria-hidden="true" className="size-6" />
        {file ? (
          <>
            <span data-testid="product-import-file-name" className="break-all font-medium">
              {file.name}
            </span>
            <span className="text-xs text-muted-foreground">{formatFileSize(file.size)}</span>
            <span className="text-xs uppercase tracking-wider text-muted-foreground">
              {t('admin.products.import.upload.replace')}
            </span>
          </>
        ) : (
          <>
            <span className="font-medium">{t('admin.products.import.upload.drop')}</span>
            <span className="text-xs uppercase tracking-wider text-muted-foreground">
              {t('admin.products.import.upload.choose')}
            </span>
          </>
        )}
        <input
          type="file"
          accept={PRODUCT_IMPORT_ACCEPT}
          disabled={disabled}
          data-testid="product-import-file-input"
          className="sr-only"
          onChange={handleChange}
        />
      </label>
      <p className="text-xs text-muted-foreground">
        {t('admin.products.import.upload.hint', PRODUCT_IMPORT_I18N_PARAMS)}
      </p>
      {errorMessage ? (
        <p role="alert" data-testid="product-import-file-error" className="text-sm text-destructive">
          {errorMessage}
        </p>
      ) : null}
    </div>
  )
}

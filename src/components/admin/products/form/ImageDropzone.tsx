import { ImagePlus } from 'lucide-react'
import { useState, type ChangeEvent, type DragEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { UPLOAD_ACCEPTED_MIME_TYPES } from '@/constants/upload'
import { cn } from '@/lib/utils'

const ACCEPT_ATTRIBUTE = UPLOAD_ACCEPTED_MIME_TYPES.join(',')

interface ImageDropzoneProps {
  disabled: boolean
  onFiles: (files: File[]) => void
}

/**
 * `accept=` only filters the picker; real validation happens in `useImageUploads` and on the server
 * (which also checks the file content).
 */
export function ImageDropzone({ disabled, onFiles }: ImageDropzoneProps) {
  const { t } = useTranslation()
  const [isOver, setIsOver] = useState(false)

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onFiles(Array.from(event.target.files ?? []))
    // Selecting the same file again must fire `change` again.
    event.target.value = ''
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault()
    setIsOver(false)
    if (!disabled) {
      onFiles(Array.from(event.dataTransfer.files))
    }
  }

  return (
    <label
      data-testid="product-form-dropzone"
      onDragOver={(event) => {
        event.preventDefault()
        setIsOver(true)
      }}
      onDragLeave={() => setIsOver(false)}
      onDrop={handleDrop}
      className={cn(
        'flex min-h-24 cursor-pointer flex-col items-center justify-center gap-2 border-2 border-dashed border-border p-4 text-center text-sm transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50',
        isOver && 'border-accent bg-accent/10',
        disabled && 'cursor-not-allowed opacity-50',
      )}
    >
      <ImagePlus aria-hidden="true" className="size-6" />
      <span className="font-medium">{t('admin.products.upload.dropHint')}</span>
      <span className="text-xs uppercase tracking-wider text-muted-foreground">
        {t('admin.products.upload.choose')}
      </span>
      <input
        type="file"
        multiple
        accept={ACCEPT_ATTRIBUTE}
        disabled={disabled}
        data-testid="product-form-file-input"
        className="sr-only"
        onChange={handleChange}
      />
    </label>
  )
}

import { useState } from 'react'
import { useWatch, type Control, type UseFieldArrayReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { UPLOAD_REJECTION_KEYS } from '@/constants/adminProductForm'
import { PRODUCT_MAX_IMAGES } from '@/constants/upload'
import { useAdminCatalogOptions } from '@/hooks/admin/useAdminCatalogOptions'
import type { UseImageUploadsResult } from '@/hooks/admin/useImageUploads'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { toVariantOptions } from '@/lib/adminVariantLabel'
import type { ProductFormValues } from '@/schemas/admin/productForm'
import { FormSection } from './FormSection'
import { ImageDropzone } from './ImageDropzone'
import { ImageGalleryItem } from './ImageGalleryItem'
import { PendingUploadItem } from './PendingUploadItem'

interface ImagesSectionProps {
  control: Control<ProductFormValues>
  gallery: UseFieldArrayReturn<ProductFormValues, 'images'>
  uploads: UseImageUploadsResult
  /** Message of a gallery-level error (e.g. too many images). */
  galleryError?: string
}

export function ImagesSection({ control, gallery, uploads, galleryError }: ImagesSectionProps) {
  const { t } = useTranslation()
  const { fields, move, remove } = gallery
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null)

  const language = useCurrentLanguage()
  const { data: options } = useAdminCatalogOptions()
  const variants = useWatch({ control, name: 'variants' })
  const variantOptions = toVariantOptions(variants, options?.colors ?? [], language)

  const totalCount = fields.length + uploads.items.length
  const isFull = totalCount >= PRODUCT_MAX_IMAGES

  function handleFiles(files: File[]) {
    const rejections = uploads.addFiles(files)
    if (rejections.length > 0) {
      toast.error(
        rejections
          .map((rejection) => t(UPLOAD_REJECTION_KEYS[rejection.reason], { name: rejection.name }))
          .join(' '),
      )
    }
  }

  function endDrag() {
    setDraggingIndex(null)
  }

  function handleDrop(target: number) {
    if (draggingIndex !== null && draggingIndex !== target) {
      move(draggingIndex, target)
    }
    endDrag()
  }

  return (
    <FormSection title={t('admin.products.upload.title')} testId="product-form-images">
      <p className="text-sm text-muted-foreground">{t('admin.products.upload.hint')}</p>
      <p className="text-xs uppercase tracking-wider" data-testid="product-form-image-count">
        {t('admin.products.upload.count', { count: totalCount, max: PRODUCT_MAX_IMAGES })}
      </p>

      <ImageDropzone disabled={isFull} onFiles={handleFiles} />

      {uploads.items.length > 0 ? (
        <ul className="space-y-2" data-testid="product-form-pending-uploads">
          {uploads.items.map((item) => (
            <PendingUploadItem
              key={item.id}
              item={item}
              onRetry={uploads.retry}
              onRemove={uploads.remove}
            />
          ))}
        </ul>
      ) : null}

      {galleryError ? (
        <p role="alert" className="text-sm text-destructive">
          {galleryError}
        </p>
      ) : null}

      {fields.length === 0 ? (
        <p className="text-sm text-muted-foreground">{t('admin.products.upload.empty')}</p>
      ) : (
        <>
          <ul className="space-y-2" data-testid="product-form-gallery">
            {fields.map((field, index) => (
              <ImageGalleryItem
                key={field.url}
                index={index}
                total={fields.length}
                url={field.url}
                variantOptions={variantOptions}
                isDragging={draggingIndex === index}
                onMove={move}
                onRemove={remove}
                onDragStart={setDraggingIndex}
                onDrop={handleDrop}
                onDragEnd={endDrag}
              />
            ))}
          </ul>
          <p className="text-xs text-muted-foreground">
            {t('admin.products.upload.galleryReplaceNote')}
          </p>
        </>
      )}
    </FormSection>
  )
}

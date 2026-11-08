import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ProductImage } from '@/components/catalog/ProductImage'
import { PRODUCT_IMAGE_ASPECT } from '@/constants/catalog'
import { cn } from '@/lib/utils'
import type { ProductImageData } from '@/schemas/catalog'

interface ImageGalleryProps {
  images: readonly ProductImageData[]
  productName: string
  /** Variant ids of the selected color. The gallery jumps to an image tied to one of them. */
  focusVariantIds: readonly string[]
  focusKey: string
}

interface Selection {
  imageId: string
  focusKey: string
}

export function ImageGallery({ images, productName, focusVariantIds, focusKey }: ImageGalleryProps) {
  const { t } = useTranslation()
  const [selection, setSelection] = useState<Selection | null>(null)

  const sorted = useMemo(() => [...images].sort((a, b) => a.position - b.position), [images])

  // A manual pick wins only until the selected color changes.
  const preferred = sorted.find((image) => image.variantId && focusVariantIds.includes(image.variantId))
  const manual =
    selection && selection.focusKey === focusKey
      ? sorted.find((image) => image.id === selection.imageId)
      : undefined
  const active = manual ?? preferred ?? sorted[0]

  return (
    <div data-testid="image-gallery" role="group" aria-label={t('catalog.gallery.label')} className="flex flex-col gap-3">
      <div className={cn('overflow-hidden rounded-md bg-muted', PRODUCT_IMAGE_ASPECT)}>
        <ProductImage
          key={active?.id ?? 'none'}
          src={active?.url ?? null}
          alt={active?.alt ?? productName}
          priority
        />
      </div>

      {sorted.length > 1 ? (
        <ul className="flex gap-2 overflow-x-auto pb-1">
          {sorted.map((image, index) => {
            const isActive = image.id === active?.id

            return (
              <li key={image.id} className="shrink-0">
                <button
                  type="button"
                  aria-label={t('catalog.gallery.thumbnail', { index: index + 1 })}
                  aria-current={isActive}
                  data-testid={`gallery-thumb-${index}`}
                  onClick={() => setSelection({ imageId: image.id, focusKey })}
                  className={cn(
                    'block size-16 overflow-hidden rounded-md border-2 bg-muted outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 sm:size-20',
                    isActive ? 'border-foreground' : 'border-transparent hover:border-border',
                  )}
                >
                  <ProductImage src={image.url} alt={image.alt ?? productName} />
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}

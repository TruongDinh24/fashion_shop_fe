import { ImageOff } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils'

interface ProductImageProps {
  src: string | null
  alt: string
  className?: string
  priority?: boolean
}

/** Falls back to a placeholder when there is no URL or the image fails to load. */
export function ProductImage({ src, alt, className, priority = false }: ProductImageProps) {
  const { t } = useTranslation()
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const showPlaceholder = !src || failedSrc === src

  if (showPlaceholder) {
    return (
      <div
        role="img"
        aria-label={alt}
        data-testid="product-image-placeholder"
        className={cn(
          'flex h-full w-full flex-col items-center justify-center gap-2 bg-muted text-muted-foreground',
          className,
        )}
      >
        <ImageOff className="size-8" aria-hidden />
        <span className="text-xs font-medium uppercase tracking-wider">
          {t('catalog.gallery.noImage')}
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onError={() => setFailedSrc(src)}
      className={cn('h-full w-full object-cover', className)}
    />
  )
}

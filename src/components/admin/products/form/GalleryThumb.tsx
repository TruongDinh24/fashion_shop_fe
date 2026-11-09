import { ImageOff } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils'

interface GalleryThumbProps {
  src: string
  alt: string
  className?: string
}

export function GalleryThumb({ src, alt, className }: GalleryThumbProps) {
  const { t } = useTranslation()
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const hasFailed = failedSrc === src

  return (
    <div
      className={cn(
        'flex aspect-square w-full items-center justify-center overflow-hidden bg-muted',
        className,
      )}
    >
      {hasFailed ? (
        <ImageOff
          role="img"
          aria-label={t('admin.products.upload.previewFailed')}
          className="size-6 text-muted-foreground"
        />
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="size-full object-cover"
          onError={() => setFailedSrc(src)}
        />
      )}
    </div>
  )
}

import { TriangleAlert } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface SlugHintProps {
  isEdit: boolean
}

/** Create: the slug is derived when left empty. Edit: changing it changes the public URL. */
export function SlugHint({ isEdit }: SlugHintProps) {
  const { t } = useTranslation()

  if (!isEdit) {
    return <p className="text-xs text-muted-foreground">{t('admin.attributes.shared.slugAutoHint')}</p>
  }
  return (
    <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
      <TriangleAlert className="mt-0.5 size-3.5 shrink-0 text-accent" aria-hidden />
      {t('admin.attributes.shared.slugWarning')}
    </p>
  )
}

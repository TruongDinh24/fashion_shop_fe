import { useTranslation } from 'react-i18next'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { formatPrice } from '@/lib/formatPrice'
import { cn } from '@/lib/utils'

interface PriceDisplayProps {
  min: number
  max: number
  className?: string
}

export function PriceDisplay({ min, max, className }: PriceDisplayProps) {
  const { t } = useTranslation()
  const lang = useCurrentLanguage()
  const formattedMin = formatPrice(min, lang)

  return (
    <span data-testid="price-display" className={cn('font-semibold tabular-nums', className)}>
      {min === max ? formattedMin : t('catalog.priceFrom', { price: formattedMin })}
    </span>
  )
}

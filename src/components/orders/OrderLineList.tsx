import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { ProductImage } from '@/components/catalog/ProductImage'
import { CART_THUMB_ASPECT } from '@/constants/cart'
import { META_SEPARATOR, TIMES_SEPARATOR } from '@/constants/order'
import { productDetailPath } from '@/constants/routes'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { formatMoney } from '@/lib/formatPrice'
import { cn } from '@/lib/utils'
import type { OrderLine } from '@/schemas/order'

interface OrderLineListProps {
  items: readonly OrderLine[]
  currency: string
}

/** Lines are the snapshot stored with the order; a deleted product (null id) is not linked. */
export function OrderLineList({ items, currency }: OrderLineListProps) {
  const { t } = useTranslation()
  const lang = useCurrentLanguage()

  return (
    <ul data-testid="order-lines" className="divide-y divide-border">
      {items.map((line) => {
        const name =
          line.productId !== null ? (
            <Link
              to={productDetailPath(line.productSlug)}
              className="hover:underline"
              data-testid="order-line-link"
            >
              {line.productName}
            </Link>
          ) : (
            line.productName
          )
        return (
          <li key={line.sku} data-testid="order-line" className="flex gap-3 py-4">
            <div className={cn('w-16 shrink-0 overflow-hidden rounded-md bg-muted sm:w-20', CART_THUMB_ASPECT)}>
              <ProductImage src={line.imageUrl} alt={line.productName} />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <p className="line-clamp-2 font-heading text-base font-bold uppercase leading-tight">
                {name}
              </p>
              <p className="text-xs text-muted-foreground">
                {t('orders.detail.variant', { color: line.colorLabel, size: line.size })}
                {META_SEPARATOR}
                {line.sku}
              </p>
              <div className="mt-auto flex flex-wrap items-end justify-between gap-2 text-sm">
                <span className="text-muted-foreground">
                  {t('orders.detail.quantity', { count: line.quantity })}
                  {TIMES_SEPARATOR}
                  {formatMoney(line.unitPrice, currency, lang)}
                </span>
                <span className="font-semibold tabular-nums">
                  {formatMoney(line.lineTotal, currency, lang)}
                </span>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

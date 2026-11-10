import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { AddToCartSection } from '@/components/catalog/detail/AddToCartSection'
import { ColorSwatches } from '@/components/catalog/detail/ColorSwatches'
import { ImageGallery } from '@/components/catalog/detail/ImageGallery'
import { SizeSelector } from '@/components/catalog/detail/SizeSelector'
import { PriceDisplay } from '@/components/catalog/PriceDisplay'
import { LOW_STOCK_THRESHOLD, VARIANTS_SELECTABLE } from '@/constants/catalog'
import { ROUTES } from '@/constants/routes'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { buildProductsPath } from '@/lib/catalogQuery'
import { formatPrice } from '@/lib/formatPrice'
import { genderLabel } from '@/lib/enumLabels'
import { cn } from '@/lib/utils'
import { findVariant, getColorOptions, getSizeOptions } from '@/lib/variants'
import type { ProductDetail } from '@/schemas/catalog'

interface ProductDetailViewProps {
  product: ProductDetail
  sizeOrder: readonly string[]
  colorCode: string | null
  size: string | null
  onColorSelect: (code: string) => void
  onSizeSelect: (size: string) => void
}

export function ProductDetailView({
  product,
  sizeOrder,
  colorCode: pickedColorCode,
  size: pickedSize,
  onColorSelect,
  onSizeSelect,
}: ProductDetailViewProps) {
  const { t } = useTranslation()
  const lang = useCurrentLanguage()

  // Listing only: with no pick, sizes span all colors, the price is a range and no variant is shown.
  const colorCode = VARIANTS_SELECTABLE ? pickedColorCode : null
  const size = VARIANTS_SELECTABLE ? pickedSize : null

  const colors = useMemo(() => getColorOptions(product.variants), [product.variants])

  const sizes = useMemo(
    () => getSizeOptions(product.variants, colorCode, sizeOrder),
    [product.variants, colorCode, sizeOrder],
  )
  // Sold out = has variants but none can be bought (no stock anywhere).
  const isSoldOut = product.variants.length > 0 && !product.variants.some((variant) => variant.inStock)
  const selectedVariant = findVariant(product.variants, colorCode, size)
  const focusVariantIds = useMemo(
    () =>
      product.variants.filter((variant) => variant.colorCode === colorCode).map((variant) => variant.id),
    [product.variants, colorCode],
  )

  return (
    <article data-testid="product-detail" className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
      <ImageGallery
        images={product.images}
        productName={product.name}
        focusVariantIds={focusVariantIds}
        focusKey={colorCode ?? ''}
      />

      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-2">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            <span data-testid="product-brand">{product.brand.name}</span>
            <span aria-hidden>·</span>
            <span>{genderLabel(t, product.gender)}</span>
          </div>
          <h1 data-testid="product-name" className="font-heading text-4xl font-bold uppercase leading-[1.05] sm:text-5xl">
            {product.name}
          </h1>
          {selectedVariant ? (
            <span data-testid="product-price" className="text-2xl font-semibold tabular-nums">
              {formatPrice(selectedVariant.price, lang)}
            </span>
          ) : (
            <PriceDisplay min={product.priceMin} max={product.priceMax} className="text-2xl" />
          )}
          {isSoldOut ? (
            <p
              role="status"
              data-testid="product-sold-out"
              className="w-fit rounded-md bg-destructive/10 px-3 py-1.5 text-sm font-semibold uppercase tracking-wide text-destructive"
            >
              {t('catalog.detail.soldOut')}
            </p>
          ) : null}
        </header>

        {colors.length > 0 ? (
          <section className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider">
              {t('catalog.detail.color')}
              {VARIANTS_SELECTABLE ? (
                <>
                  :{' '}
                  <span className="font-normal normal-case text-muted-foreground">
                    {colors.find((color) => color.code === colorCode)?.label ??
                      t('catalog.detail.selectColor')}
                  </span>
                </>
              ) : null}
            </h2>
            <ColorSwatches
              colors={colors}
              selected={colorCode}
              groupLabel={t('catalog.detail.color')}
              unavailableLabel={t('catalog.detail.outOfStock')}
              selectable={VARIANTS_SELECTABLE}
              onSelect={onColorSelect}
            />
          </section>
        ) : null}

        {sizes.length > 0 ? (
          <section className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider">
              {t('catalog.detail.size')}
            </h2>
            <SizeSelector
              sizes={sizes}
              selected={size}
              groupLabel={t('catalog.detail.size')}
              unavailableLabel={t('catalog.detail.outOfStock')}
              selectable={VARIANTS_SELECTABLE}
              onSelect={onSizeSelect}
            />
            {VARIANTS_SELECTABLE ? <StockNote variantStock={selectedVariant} /> : null}
          </section>
        ) : null}

        {VARIANTS_SELECTABLE && product.variants.length > 0 ? (
          <AddToCartSection product={product} variant={selectedVariant} />
        ) : null}

        {product.description ? (
          <section className="flex flex-col gap-2 border-t border-border pt-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider">
              {t('catalog.detail.description')}
            </h2>
            <p data-testid="product-description" className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
              {product.description}
            </p>
          </section>
        ) : null}

        {product.sports.length > 0 ? (
          <section className="flex flex-col gap-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider">
              {t('catalog.detail.sports')}
            </h2>
            <ul data-testid="product-sports" className="flex flex-wrap gap-2">
              {product.sports.map((sport) => (
                <li key={sport.slug}>
                  <Link
                    to={buildProductsPath(ROUTES.HOME, { sport: sport.slug })}
                    className="inline-block rounded-full border border-border px-3 py-1 text-xs font-medium hover:border-foreground"
                  >
                    {sport.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </article>
  )
}

interface StockNoteProps {
  variantStock: ProductDetail['variants'][number] | undefined
}

function StockNote({ variantStock }: StockNoteProps) {
  const { t } = useTranslation()

  if (!variantStock) {
    return <p className="text-xs text-muted-foreground">{t('catalog.detail.selectSize')}</p>
  }

  const isLow = variantStock.inStock && variantStock.stockQuantity <= LOW_STOCK_THRESHOLD

  return (
    <p
      data-testid="stock-note"
      className={cn(
        'text-xs font-medium',
        variantStock.inStock ? 'text-muted-foreground' : 'text-destructive',
        isLow && 'text-accent-foreground',
      )}
    >
      {!variantStock.inStock
        ? t('catalog.detail.unavailable')
        : isLow
          ? t('catalog.detail.lowStock', { count: variantStock.stockQuantity })
          : t('catalog.detail.inStock')}
    </p>
  )
}

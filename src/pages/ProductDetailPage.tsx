import { ChevronRight, PackageSearch, TriangleAlert } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate, useParams } from 'react-router'
import { ProductDetailSkeleton } from '@/components/catalog/detail/ProductDetailSkeleton'
import { ProductDetailView } from '@/components/catalog/detail/ProductDetailView'
import { StateMessage } from '@/components/catalog/StateMessage'
import { API_ERROR_CODES } from '@/constants/api'
import { ROUTES } from '@/constants/routes'
import { useCatalogFilters } from '@/hooks/useCatalogFilters'
import { useLocalizedProductRedirect } from '@/hooks/useLocalizedProductRedirect'
import { useProduct } from '@/hooks/useProduct'
import { useVariantSelection } from '@/hooks/useVariantSelection'
import { ApiError } from '@/lib/apiClient'
import { getCatalogErrorMessageKey } from '@/lib/apiErrorMessage'
import { buildProductsPath } from '@/lib/catalogQuery'

const EMPTY_SIZE_ORDER: readonly string[] = []

export default function ProductDetailPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { slug = '' } = useParams()
  const { data: product, error, isPending, refetch } = useProduct(slug)
  const { data: filterOptions } = useCatalogFilters()
  const isResolving = useLocalizedProductRedirect({ product, error, slug })
  const variantSelection = useVariantSelection(product)

  const isNotFound = error instanceof ApiError && error.code === API_ERROR_CODES.PRODUCT_NOT_FOUND

  if (isResolving) {
    return (
      <div data-testid="product-detail-resolving" role="status">
        <span className="sr-only">{t('catalog.detail.switchingLanguage')}</span>
        <ProductDetailSkeleton />
      </div>
    )
  }

  if (isPending) {
    return <ProductDetailSkeleton />
  }

  if (isNotFound) {
    return (
      <StateMessage
        testId="product-not-found"
        icon={PackageSearch}
        title={t('catalog.notFound.title')}
        description={t('catalog.notFound.description')}
        actionLabel={t('catalog.notFound.action')}
        onAction={() => void navigate(ROUTES.PRODUCTS)}
      />
    )
  }

  if (error || !product) {
    return (
      <StateMessage
        testId="product-error"
        icon={TriangleAlert}
        title={t('catalog.error.title')}
        description={t(getCatalogErrorMessageKey(error))}
        actionLabel={t('catalog.error.retry')}
        onAction={() => void refetch()}
      />
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <nav aria-label={t('catalog.detail.breadcrumb')} data-testid="breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
          <li className="flex items-center gap-1">
            <Link to={ROUTES.HOME} className="hover:text-foreground hover:underline">
              {t('common.nav.home')}
            </Link>
            <ChevronRight className="size-3" aria-hidden />
          </li>
          <li className="flex items-center gap-1">
            <Link to={ROUTES.PRODUCTS} className="hover:text-foreground hover:underline">
              {t('common.nav.products')}
            </Link>
            <ChevronRight className="size-3" aria-hidden />
          </li>
          <li className="flex items-center gap-1">
            <Link
              to={buildProductsPath(ROUTES.PRODUCTS, { category: product.category.slug })}
              className="hover:text-foreground hover:underline"
            >
              {product.category.name}
            </Link>
            <ChevronRight className="size-3" aria-hidden />
          </li>
          <li aria-current="page" className="font-medium text-foreground">
            {product.name}
          </li>
        </ol>
      </nav>

      <ProductDetailView
        key={product.id}
        product={product}
        sizeOrder={filterOptions?.sizes ?? EMPTY_SIZE_ORDER}
        colorCode={variantSelection.colorCode}
        size={variantSelection.size}
        onColorSelect={variantSelection.selectColor}
        onSizeSelect={variantSelection.selectSize}
      />
    </div>
  )
}

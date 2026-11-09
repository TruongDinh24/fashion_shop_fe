import { ArrowLeft } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'
import { ProductForm } from '@/components/admin/products/form/ProductForm'
import { Button, buttonVariants } from '@/components/ui/button'
import { ADMIN_ROUTES } from '@/constants/routes'
import { useAdminCatalogOptions } from '@/hooks/admin/useAdminCatalogOptions'
import { useAdminProduct } from '@/hooks/admin/useAdminProduct'
import { getAdminErrorKey } from '@/lib/adminErrors'

/** Serves both `ADMIN_ROUTES.PRODUCT_NEW` (no `:id` param) and `ADMIN_ROUTES.PRODUCT_EDIT`. */
export default function AdminProductFormPage() {
  const { t } = useTranslation()
  const { id } = useParams()
  const isEditing = id !== undefined

  const productQuery = useAdminProduct(id)
  const optionsQuery = useAdminCatalogOptions()

  const title = t(isEditing ? 'admin.products.form.titleEdit' : 'admin.products.form.titleCreate')
  const backLink = (
    <Link
      to={ADMIN_ROUTES.PRODUCTS}
      data-testid="product-form-back"
      className={buttonVariants({ variant: 'outline' })}
    >
      <ArrowLeft />
      {t('admin.products.form.back')}
    </Link>
  )

  const loadError = (isEditing ? productQuery.error : null) ?? optionsQuery.error
  const isLoading =
    optionsQuery.isPending || (isEditing && productQuery.isPending)

  function retry() {
    void optionsQuery.refetch()
    if (isEditing) {
      void productQuery.refetch()
    }
  }

  let content = null
  if (loadError) {
    content = (
      <div
        role="alert"
        data-testid="product-form-load-error"
        className="space-y-3 border-2 border-destructive bg-destructive/10 p-4 text-sm"
      >
        <p className="font-medium text-destructive">
          {t('admin.products.form.loadError')} {t(getAdminErrorKey(loadError))}
        </p>
        <Button type="button" variant="outline" onClick={retry}>
          {t('admin.common.retry')}
        </Button>
      </div>
    )
  } else if (isLoading || !optionsQuery.data) {
    content = (
      <p role="status" data-testid="product-form-loading" className="text-sm text-muted-foreground">
        {t('admin.products.form.loading')}
      </p>
    )
  } else if (isEditing && !productQuery.data) {
    content = null
  } else {
    content = (
      <ProductForm
        key={productQuery.data?.id ?? 'new'}
        product={isEditing ? productQuery.data : undefined}
        options={optionsQuery.data}
      />
    )
  }

  return (
    <div data-testid="admin-product-form-page">
      <AdminPageHeader title={title} actions={backLink} />
      {content}
    </div>
  )
}

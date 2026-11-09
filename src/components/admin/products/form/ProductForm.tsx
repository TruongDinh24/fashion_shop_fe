import { FormProvider, useFieldArray } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Button, buttonVariants } from '@/components/ui/button'
import { ADMIN_ROUTES } from '@/constants/routes'
import { cn } from '@/lib/utils'
import { useImageUploads } from '@/hooks/admin/useImageUploads'
import { useProductForm } from '@/hooks/admin/useProductForm'
import { useProductFormMessage } from '@/hooks/admin/useProductFormMessage'
import type { AdminProductDetail } from '@/schemas/admin/product'
import type { AdminCatalogOptions } from '@/schemas/admin/options'
import { FormErrorBanner } from './FormErrorBanner'
import { GeneralSection } from './GeneralSection'
import { ImagesSection } from './ImagesSection'
import { TranslationsSection } from './TranslationsSection'
import { VariantsSection } from './VariantsSection'

interface ProductFormProps {
  /** Undefined: create mode. */
  product?: AdminProductDetail
  options: AdminCatalogOptions
}

export function ProductForm({ product, options }: ProductFormProps) {
  const { t } = useTranslation()
  const message = useProductFormMessage()
  const { form, isEditing, isSaving, submitError, submit } = useProductForm(product)

  const gallery = useFieldArray({ control: form.control, name: 'images' })
  const uploads = useImageUploads({
    galleryCount: gallery.fields.length,
    onUploaded: (url) => {
      // The same public URL must not appear twice: the server rejects duplicate items.
      if (!gallery.fields.some((field) => field.url === url)) {
        gallery.append({ url, alt: '', variantSku: '' })
      }
    },
  })

  const isSaveDisabled = isSaving || uploads.isBlocking

  return (
    <FormProvider {...form}>
      <form noValidate onSubmit={submit} data-testid="product-form" className="space-y-6">
        {submitError ? <FormErrorBanner error={submitError} /> : null}

        <GeneralSection options={options} />
        <TranslationsSection isEditing={isEditing} />
        <VariantsSection options={options} />
        <ImagesSection
          control={form.control}
          gallery={gallery}
          uploads={uploads}
          galleryError={message(form.formState.errors.images?.message)}
        />

        <div className="sticky bottom-0 z-10 -mx-4 flex flex-wrap items-center justify-end gap-3 border-t-2 border-foreground bg-background px-4 py-3 sm:mx-0 sm:px-0">
          {uploads.isBlocking ? (
            <p role="status" className="mr-auto text-xs text-muted-foreground">
              {t('admin.products.form.uploadsPending')}
            </p>
          ) : null}
          <Link
            to={ADMIN_ROUTES.PRODUCTS}
            data-testid="product-form-cancel"
            className={cn(buttonVariants({ variant: 'outline' }), 'h-11')}
          >
            {t('admin.common.cancel')}
          </Link>
          <Button
            type="submit"
            disabled={isSaveDisabled}
            data-testid="product-form-submit"
            className="h-11 px-6 text-sm uppercase tracking-wide"
          >
            {isSaving
              ? t('admin.common.saving')
              : t(
                  isEditing
                    ? 'admin.products.form.submitUpdate'
                    : 'admin.products.form.submitCreate',
                )}
          </Button>
        </div>
      </form>
    </FormProvider>
  )
}

import { ArrowLeft } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'
import { FormSection } from '@/components/admin/products/form/FormSection'
import { ImportErrorPanel } from '@/components/admin/products/import/ImportErrorPanel'
import { ImportFileDropzone } from '@/components/admin/products/import/ImportFileDropzone'
import { ImportResultTable } from '@/components/admin/products/import/ImportResultTable'
import { ImportTemplateStep } from '@/components/admin/products/import/ImportTemplateStep'
import { ImportValidationSummary } from '@/components/admin/products/import/ImportValidationSummary'
import { Button, buttonVariants } from '@/components/ui/button'
import { PRODUCT_IMPORT_I18N_PARAMS } from '@/constants/adminProductImportI18n'
import { ADMIN_ROUTES } from '@/constants/routes'
import { useProductImport } from '@/hooks/admin/useProductImport'
import { isRetryableImportError } from '@/lib/adminProductImport'
import { cn } from '@/lib/utils'

export default function AdminProductImportPage() {
  const { t } = useTranslation()
  const importFlow = useProductImport()
  const { file, dryRun, result, error, isChecking, isImporting } = importFlow
  const isBusy = isChecking || isImporting
  // `dryRun` is only set while the check succeeded, so an error next to it came from the import.
  const canImport =
    file !== null && dryRun !== null && (error === null || isRetryableImportError(error))

  return (
    <div data-testid="admin-product-import-page" className="flex flex-col gap-6">
      <AdminPageHeader
        title={t('admin.products.import.title')}
        testId="admin-product-import-header"
        actions={
          <Link
            to={ADMIN_ROUTES.PRODUCTS}
            data-testid="admin-product-import-back"
            className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-10 gap-2 px-4')}
          >
            <ArrowLeft aria-hidden />
            {t('admin.products.import.backToList')}
          </Link>
        }
      />

      {result ? (
        <>
          <ImportResultTable result={result} />
          <div>
            <Button
              type="button"
              variant="outline"
              data-testid="product-import-another"
              onClick={importFlow.reset}
            >
              {t('admin.products.import.actions.importAnother')}
            </Button>
          </div>
        </>
      ) : (
        <>
          <ImportTemplateStep />
          <FormSection
            title={t('admin.products.import.upload.title')}
            testId="product-import-upload"
          >
            <ImportFileDropzone
              file={file}
              disabled={isBusy}
              errorMessage={
                importFlow.fileErrorKey
                  ? t(importFlow.fileErrorKey, PRODUCT_IMPORT_I18N_PARAMS)
                  : null
              }
              onFile={importFlow.selectFile}
            />
            {error ? <ImportErrorPanel error={error} /> : null}
            {canImport && dryRun ? <ImportValidationSummary dryRun={dryRun} /> : null}
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant={canImport ? 'outline' : 'default'}
                data-testid="product-import-check"
                disabled={!file || isBusy}
                onClick={importFlow.check}
              >
                {isChecking
                  ? t('admin.products.import.actions.checking')
                  : t('admin.products.import.actions.check')}
              </Button>
              {canImport ? (
                <Button
                  type="button"
                  data-testid="product-import-submit"
                  disabled={isBusy}
                  onClick={importFlow.runImport}
                >
                  {isImporting
                    ? t('admin.products.import.actions.importing')
                    : t('admin.products.import.actions.import')}
                </Button>
              ) : null}
            </div>
          </FormSection>
        </>
      )}
    </div>
  )
}

import { Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { FormSection } from '@/components/admin/products/form/FormSection'
import { Button } from '@/components/ui/button'
import { useProductImportTemplate } from '@/hooks/admin/useProductImportTemplate'
import { getAdminErrorKey } from '@/lib/adminErrors'

export function ImportTemplateStep() {
  const { t } = useTranslation()
  const template = useProductImportTemplate()

  function handleDownload() {
    template.mutate(undefined, {
      onError: (error) => toast.error(t(getAdminErrorKey(error))),
    })
  }

  return (
    <FormSection title={t('admin.products.import.template.title')} testId="product-import-template">
      <p className="text-sm text-muted-foreground">
        {t('admin.products.import.template.description')}
      </p>
      <ul className="list-disc space-y-1 pl-5 text-sm">
        <li>{t('admin.products.import.template.stepProducts')}</li>
        <li>{t('admin.products.import.template.stepVariants')}</li>
        <li>{t('admin.products.import.template.stepImages')}</li>
        <li>{t('admin.products.import.template.stepReference')}</li>
      </ul>
      <Button
        type="button"
        variant="outline"
        data-testid="product-import-download-template"
        disabled={template.isPending}
        onClick={handleDownload}
      >
        <Download aria-hidden />
        {template.isPending
          ? t('admin.products.import.template.downloading')
          : t('admin.products.import.template.download')}
      </Button>
    </FormSection>
  )
}

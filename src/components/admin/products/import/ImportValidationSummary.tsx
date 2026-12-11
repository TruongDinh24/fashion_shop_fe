import { CircleCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { ProductImportDryRun, ProductImportWarning } from '@/schemas/admin/productImport'

interface ImportValidationSummaryProps {
  dryRun: ProductImportDryRun
}

export function ImportWarningList({ warnings }: { warnings: readonly ProductImportWarning[] }) {
  const { t } = useTranslation()
  if (warnings.length === 0) {
    return null
  }
  return (
    <div data-testid="product-import-warnings" className="space-y-1 text-sm">
      <p className="font-medium">{t('admin.products.import.warnings.title')}</p>
      <ul className="list-disc space-y-0.5 pl-5 text-xs text-muted-foreground">
        {warnings.map((warning, index) => (
          <li key={`${warning.path}:${index}`}>
            <code>{warning.path}</code>: {warning.message}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ImportValidationSummary({ dryRun }: ImportValidationSummaryProps) {
  const { t } = useTranslation()
  const counts = [
    { key: 'products', value: dryRun.summary.products },
    { key: 'variants', value: dryRun.summary.variants },
    { key: 'images', value: dryRun.summary.images },
  ] as const

  return (
    <div
      data-testid="product-import-summary"
      className="space-y-3 border-2 border-foreground bg-card p-4"
    >
      <p className="flex items-center gap-2 font-heading text-lg font-bold uppercase">
        <CircleCheck aria-hidden className="size-5 text-accent" />
        {t('admin.products.import.summary.title')}
      </p>
      <p className="text-sm text-muted-foreground">
        {t('admin.products.import.summary.description')}
      </p>
      <dl className="grid grid-cols-3 gap-3 text-center">
        {counts.map(({ key, value }) => (
          <div key={key} className="border border-border p-2">
            <dt className="text-xs uppercase tracking-wider text-muted-foreground">
              {t(`admin.products.import.summary.${key}`)}
            </dt>
            <dd data-testid={`product-import-count-${key}`} className="text-2xl font-bold tabular-nums">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <ImportWarningList warnings={dryRun.warnings} />
    </div>
  )
}

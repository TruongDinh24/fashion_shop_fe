import { CircleCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { adminProductEditPath } from '@/constants/routes'
import type { ProductImportResult } from '@/schemas/admin/productImport'
import { ImportWarningList } from './ImportValidationSummary'

interface ImportResultTableProps {
  result: ProductImportResult
}

export function ImportResultTable({ result }: ImportResultTableProps) {
  const { t } = useTranslation()

  return (
    <div data-testid="product-import-result" className="space-y-3 border-2 border-foreground bg-card p-4">
      <p className="flex items-center gap-2 font-heading text-lg font-bold uppercase">
        <CircleCheck aria-hidden className="size-5 text-accent" />
        {t('admin.products.import.result.title', { count: result.created })}
      </p>
      <p className="text-sm text-muted-foreground">{t('admin.products.import.result.draftNote')}</p>
      <div className="max-h-96 overflow-auto border border-border bg-background">
        <Table data-testid="product-import-result-table">
          <TableHeader>
            <TableRow>
              <TableHead>{t('admin.products.import.result.columns.key')}</TableHead>
              <TableHead>{t('admin.products.import.result.columns.row')}</TableHead>
              <TableHead>{t('admin.products.import.result.columns.slug')}</TableHead>
              <TableHead>
                <span className="sr-only">{t('admin.products.import.result.columns.view')}</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {result.products.map((product) => (
              <TableRow key={product.id} data-testid={`product-import-result-row-${product.key}`}>
                <TableCell>{product.key}</TableCell>
                <TableCell className="tabular-nums">{product.row}</TableCell>
                <TableCell className="break-all">{product.slug}</TableCell>
                <TableCell>
                  <Link
                    to={adminProductEditPath(product.id)}
                    className="text-sm font-medium underline underline-offset-2"
                  >
                    {t('admin.products.import.result.view')}
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <ImportWarningList warnings={result.warnings} />
    </div>
  )
}

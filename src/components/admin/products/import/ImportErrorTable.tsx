import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { PRODUCT_IMPORT_SHEET_FILTER_ALL } from '@/constants/adminProductImport'
import type { ApiErrorDetail } from '@/lib/apiClient'
import { getImportDetailLocation, listImportSheets } from '@/lib/adminProductImport'

interface ImportErrorTableProps {
  rows: readonly ApiErrorDetail[]
}

/** Scrolls inside a bounded box: up to 200 rows would otherwise push the page actions away. */
export function ImportErrorTable({ rows }: ImportErrorTableProps) {
  const { t } = useTranslation()
  const [sheet, setSheet] = useState<string>(PRODUCT_IMPORT_SHEET_FILTER_ALL)
  const sheets = useMemo(() => listImportSheets(rows), [rows])
  const visible = useMemo(
    () =>
      sheet === PRODUCT_IMPORT_SHEET_FILTER_ALL
        ? rows
        : rows.filter((detail) => getImportDetailLocation(detail).sheet === sheet),
    [rows, sheet],
  )

  return (
    <div className="space-y-2">
      {sheets.length > 1 ? (
        <div
          role="group"
          aria-label={t('admin.products.import.errorPanel.filterLabel')}
          className="flex flex-wrap gap-2"
        >
          {[PRODUCT_IMPORT_SHEET_FILTER_ALL, ...sheets].map((option) => (
            <Button
              key={option}
              type="button"
              size="sm"
              variant={option === sheet ? 'default' : 'outline'}
              aria-pressed={option === sheet}
              data-testid={`product-import-filter-${option}`}
              onClick={() => setSheet(option)}
            >
              {option === PRODUCT_IMPORT_SHEET_FILTER_ALL
                ? t('admin.products.import.errorPanel.filterAll')
                : option}
            </Button>
          ))}
        </div>
      ) : null}
      <div className="max-h-96 overflow-auto border border-border bg-background">
        <Table data-testid="product-import-error-table">
          <TableHeader>
            <TableRow>
              <TableHead>{t('admin.products.import.errorPanel.columns.sheet')}</TableHead>
              <TableHead>{t('admin.products.import.errorPanel.columns.row')}</TableHead>
              <TableHead>{t('admin.products.import.errorPanel.columns.column')}</TableHead>
              <TableHead>{t('admin.products.import.errorPanel.columns.key')}</TableHead>
              <TableHead>{t('admin.products.import.errorPanel.columns.message')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map((detail, index) => {
              const location = getImportDetailLocation(detail)
              return (
                <TableRow key={`${detail.path}:${detail.message}:${index}`}>
                  <TableCell>{location.sheet}</TableCell>
                  <TableCell className="tabular-nums">{location.row ?? ''}</TableCell>
                  <TableCell>{location.column}</TableCell>
                  <TableCell>{location.key}</TableCell>
                  <TableCell className="min-w-56 whitespace-normal">{detail.message}</TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

import type { ReactNode } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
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

export interface AttributeColumn<TItem> {
  id: string
  header: string
  render: (item: TItem) => ReactNode
  className?: string
}

interface AttributeTableProps<TItem> {
  testId: string
  columns: readonly AttributeColumn<TItem>[]
  items: readonly TItem[]
  getId: (item: TItem) => string
  getName: (item: TItem) => string
  onEdit: (item: TItem) => void
  onDelete: (item: TItem) => void
}

export function AttributeTable<TItem>({
  testId,
  columns,
  items,
  getId,
  getName,
  onEdit,
  onDelete,
}: AttributeTableProps<TItem>) {
  const { t } = useTranslation()

  return (
    <div className="rounded-lg border">
      <Table data-testid={testId}>
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column.id} className={column.className}>
                {column.header}
              </TableHead>
            ))}
            <TableHead className="w-24 text-right">{t('admin.common.actions')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => {
            const id = getId(item)
            return (
              <TableRow key={id} data-testid={`${testId}-row-${id}`}>
                {columns.map((column) => (
                  <TableCell key={column.id} className={column.className}>
                    {column.render(item)}
                  </TableCell>
                ))}
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`${t('admin.common.edit')}: ${getName(item)}`}
                      onClick={() => onEdit(item)}
                    >
                      <Pencil aria-hidden />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`${t('admin.common.delete')}: ${getName(item)}`}
                      onClick={() => onDelete(item)}
                    >
                      <Trash2 aria-hidden />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}

import { useState, type ReactNode } from 'react'
import { AlertTriangle, Inbox, Plus } from 'lucide-react'
import type { DefaultValues, FieldValues, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import type { z } from 'zod'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'
import {
  AttributeFormDialog,
  type FieldByCode,
} from '@/components/admin/attributes/AttributeFormDialog'
import {
  AttributeTable,
  type AttributeColumn,
} from '@/components/admin/attributes/AttributeTable'
import { DeleteAttributeDialog } from '@/components/admin/attributes/DeleteAttributeDialog'
import { StateMessage } from '@/components/catalog/StateMessage'
import { Button } from '@/components/ui/button'
import { getAdminErrorKey } from '@/lib/adminErrors'
import { isNotFoundError } from '@/lib/attributeErrors'

const SKELETON_ROW_COUNT = 5

export interface AttributeCrudLabels {
  title: string
  create: string
  createTitle: string
  editTitle: string
  deleteTitle: string
  deleteDescription: (name: string) => string
  emptyTitle: string
}

export interface AttributeFieldsContext<TValues extends FieldValues, TItem> {
  form: UseFormReturn<TValues>
  /** The item being edited, null while creating. */
  item: TItem | null
  /** Every item of the list (parent drop-downs need the whole list). */
  items: readonly TItem[]
}

interface AttributeCrudPageProps<TItem, TValues extends FieldValues> {
  testId: string
  labels: AttributeCrudLabels
  columns: readonly AttributeColumn<TItem>[]
  items: readonly TItem[] | undefined
  isPending: boolean
  error: Error | null
  onRetry: () => void
  getId: (item: TItem) => string
  getName: (item: TItem) => string
  schema: z.ZodType<TValues, TValues>
  toDefaults: (item: TItem | null) => DefaultValues<TValues>
  renderFields: (context: AttributeFieldsContext<TValues, TItem>) => ReactNode
  /** Sends create (item null) or update. Resolve without a request when nothing changed. */
  save: (values: TValues, item: TItem | null) => Promise<void>
  remove: (item: TItem) => Promise<void>
  fieldByCode: FieldByCode<TValues>
}

type DialogState<TItem> =
  | { kind: 'create' }
  | { kind: 'edit'; item: TItem }
  | { kind: 'delete'; item: TItem }

function ListSkeleton({ testId }: { testId: string }) {
  const { t } = useTranslation()
  return (
    <div
      role="status"
      aria-label={t('admin.common.loading')}
      data-testid={`${testId}-loading`}
      className="space-y-2"
    >
      {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
        <div key={index} className="h-11 animate-pulse rounded-lg bg-muted" />
      ))}
    </div>
  )
}

export function AttributeCrudPage<TItem, TValues extends FieldValues>({
  testId,
  labels,
  columns,
  items,
  isPending,
  error,
  onRetry,
  getId,
  getName,
  schema,
  toDefaults,
  renderFields,
  save,
  remove,
  fieldByCode,
}: AttributeCrudPageProps<TItem, TValues>) {
  const { t } = useTranslation()
  const [dialog, setDialog] = useState<DialogState<TItem> | null>(null)
  const closeDialog = () => setDialog(null)

  /** The row was deleted elsewhere: tell the admin and reload instead of failing in the dialog. */
  function handleNotFound(failure: Error): void {
    toast.error(t(getAdminErrorKey(failure)))
    onRetry()
  }

  async function handleSave(values: TValues, item: TItem | null): Promise<void> {
    try {
      await save(values, item)
      toast.success(t('admin.common.saved'))
    } catch (failure: unknown) {
      if (failure instanceof Error && isNotFoundError(failure)) {
        handleNotFound(failure)
        return
      }
      throw failure
    }
  }

  async function handleDelete(item: TItem): Promise<void> {
    try {
      await remove(item)
      toast.success(t('admin.common.deleted'))
    } catch (failure: unknown) {
      if (failure instanceof Error && isNotFoundError(failure)) {
        handleNotFound(failure)
        return
      }
      throw failure
    }
  }

  function renderBody(): ReactNode {
    if (isPending) {
      return <ListSkeleton testId={testId} />
    }
    if (error) {
      return (
        <StateMessage
          icon={AlertTriangle}
          title={t('admin.attributes.shared.loadErrorTitle')}
          description={t(getAdminErrorKey(error))}
          actionLabel={t('admin.common.retry')}
          onAction={onRetry}
          testId={`${testId}-error`}
        />
      )
    }
    if (!items || items.length === 0) {
      return (
        <StateMessage
          icon={Inbox}
          title={labels.emptyTitle}
          description={t('admin.common.noData')}
          actionLabel={labels.create}
          onAction={() => setDialog({ kind: 'create' })}
          testId={`${testId}-empty`}
        />
      )
    }
    return (
      <AttributeTable
        testId={`${testId}-table`}
        columns={columns}
        items={items}
        getId={getId}
        getName={getName}
        onEdit={(item) => setDialog({ kind: 'edit', item })}
        onDelete={(item) => setDialog({ kind: 'delete', item })}
      />
    )
  }

  const listItems = items ?? []

  return (
    <div data-testid={testId}>
      <AdminPageHeader
        title={labels.title}
        testId={`${testId}-header`}
        actions={
          <Button onClick={() => setDialog({ kind: 'create' })} data-testid={`${testId}-create`}>
            <Plus aria-hidden />
            {labels.create}
          </Button>
        }
      />
      {renderBody()}

      {dialog && dialog.kind !== 'delete' ? (
        <AttributeFormDialog<TValues>
          key={dialog.kind === 'edit' ? getId(dialog.item) : dialog.kind}
          title={dialog.kind === 'edit' ? labels.editTitle : labels.createTitle}
          testId={`${testId}-form`}
          schema={schema}
          defaultValues={toDefaults(dialog.kind === 'edit' ? dialog.item : null)}
          onSubmit={(values) => handleSave(values, dialog.kind === 'edit' ? dialog.item : null)}
          onClose={closeDialog}
          fieldByCode={fieldByCode}
          renderFields={(form) =>
            renderFields({
              form,
              item: dialog.kind === 'edit' ? dialog.item : null,
              items: listItems,
            })
          }
        />
      ) : null}

      {dialog?.kind === 'delete' ? (
        <DeleteAttributeDialog
          title={labels.deleteTitle}
          description={labels.deleteDescription(getName(dialog.item))}
          testId={`${testId}-delete`}
          onConfirm={() => handleDelete(dialog.item)}
          onClose={closeDialog}
        />
      ) : null}
    </div>
  )
}

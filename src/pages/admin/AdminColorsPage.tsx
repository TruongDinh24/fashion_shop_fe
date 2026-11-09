import { useTranslation } from 'react-i18next'
import { AttributeCrudPage } from '@/components/admin/attributes/AttributeCrudPage'
import type { AttributeColumn } from '@/components/admin/attributes/AttributeTable'
import { ColorFields } from '@/components/admin/attributes/ColorFields'
import { ATTRIBUTE_FIELD_BY_CODE, EMPTY_CELL } from '@/constants/attributes'
import {
  useAdminColors,
  useCreateAdminColor,
  useDeleteAdminColor,
  useUpdateAdminColor,
} from '@/hooks/admin/useAdminColors'
import {
  buildCreateColorPayload,
  buildUpdateColorPayload,
  colorToFormValues,
} from '@/lib/attributeForms'
import { colorFormSchema, type ColorFormValues } from '@/schemas/admin/attributeForms'
import type { AdminColor } from '@/schemas/admin/color'

export default function AdminColorsPage() {
  const { t } = useTranslation()
  const colors = useAdminColors()
  const createColor = useCreateAdminColor()
  const updateColor = useUpdateAdminColor()
  const deleteColor = useDeleteAdminColor()

  const columns: AttributeColumn<AdminColor>[] = [
    {
      id: 'code',
      header: t('admin.attributes.columns.code'),
      render: (color) => (
        <span className="flex items-center gap-2">
          <span
            aria-hidden
            className="size-5 shrink-0 rounded-full border"
            style={color.hex ? { backgroundColor: color.hex } : undefined}
          />
          <code className="text-xs">{color.code}</code>
        </span>
      ),
    },
    {
      id: 'labelVi',
      header: t('admin.attributes.columns.nameVi'),
      render: (color) => <span className="font-medium">{color.labels.vi}</span>,
    },
    {
      id: 'labelEn',
      header: t('admin.attributes.columns.nameEn'),
      render: (color) => color.labels.en ?? EMPTY_CELL,
    },
    {
      id: 'hex',
      header: t('admin.attributes.columns.hex'),
      render: (color) => (color.hex ? <code className="text-xs">{color.hex}</code> : EMPTY_CELL),
    },
    {
      id: 'variants',
      header: t('admin.attributes.columns.variants'),
      render: (color) => color.variantCount,
    },
  ]

  async function save(values: ColorFormValues, color: AdminColor | null): Promise<void> {
    if (color === null) {
      await createColor.mutateAsync(buildCreateColorPayload(values))
      return
    }
    const payload = buildUpdateColorPayload(values, color)
    if (payload !== null) {
      await updateColor.mutateAsync({ code: color.code, payload })
    }
  }

  return (
    <AttributeCrudPage<AdminColor, ColorFormValues>
      testId="admin-colors-page"
      labels={{
        title: t('admin.nav.colors'),
        create: t('admin.attributes.colors.create'),
        createTitle: t('admin.attributes.colors.createTitle'),
        editTitle: t('admin.attributes.colors.editTitle'),
        deleteTitle: t('admin.attributes.colors.deleteTitle'),
        deleteDescription: (name) => t('admin.attributes.colors.deleteDescription', { name }),
        emptyTitle: t('admin.attributes.colors.emptyTitle'),
      }}
      columns={columns}
      items={colors.data}
      isPending={colors.isPending}
      error={colors.error}
      onRetry={() => void colors.refetch()}
      getId={(color) => color.code}
      getName={(color) => color.labels.vi}
      schema={colorFormSchema}
      toDefaults={colorToFormValues}
      renderFields={({ form, item }) => <ColorFields form={form} isEdit={item !== null} />}
      save={save}
      remove={(color) => deleteColor.mutateAsync(color.code)}
      fieldByCode={ATTRIBUTE_FIELD_BY_CODE.color}
    />
  )
}

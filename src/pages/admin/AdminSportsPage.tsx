import { useTranslation } from 'react-i18next'
import { AttributeCrudPage } from '@/components/admin/attributes/AttributeCrudPage'
import type { AttributeColumn } from '@/components/admin/attributes/AttributeTable'
import { TranslationFields } from '@/components/admin/attributes/TranslationFields'
import { ATTRIBUTE_FIELD_BY_CODE, EMPTY_CELL } from '@/constants/attributes'
import {
  useAdminSports,
  useCreateAdminSport,
  useDeleteAdminSport,
  useUpdateAdminSport,
} from '@/hooks/admin/useAdminSports'
import {
  buildCreateSportPayload,
  buildUpdateSportPayload,
  sportToFormValues,
} from '@/lib/attributeForms'
import { sportFormSchema, type SportFormValues } from '@/schemas/admin/attributeForms'
import type { AdminSport } from '@/schemas/admin/sport'

export default function AdminSportsPage() {
  const { t } = useTranslation()
  const sports = useAdminSports()
  const createSport = useCreateAdminSport()
  const updateSport = useUpdateAdminSport()
  const deleteSport = useDeleteAdminSport()

  const columns: AttributeColumn<AdminSport>[] = [
    {
      id: 'name',
      header: t('admin.attributes.columns.nameVi'),
      render: (sport) => <span className="font-medium">{sport.translations.vi.name}</span>,
    },
    {
      id: 'nameEn',
      header: t('admin.attributes.columns.nameEn'),
      render: (sport) => sport.translations.en?.name ?? EMPTY_CELL,
    },
    {
      id: 'slug',
      header: t('admin.attributes.columns.slugVi'),
      render: (sport) => <code className="text-xs">{sport.translations.vi.slug}</code>,
    },
    {
      id: 'products',
      header: t('admin.attributes.columns.products'),
      render: (sport) => sport.productCount,
    },
  ]

  async function save(values: SportFormValues, sport: AdminSport | null): Promise<void> {
    if (sport === null) {
      await createSport.mutateAsync(buildCreateSportPayload(values))
      return
    }
    const payload = buildUpdateSportPayload(values, sport)
    if (payload !== null) {
      await updateSport.mutateAsync({ id: sport.id, payload })
    }
  }

  return (
    <AttributeCrudPage<AdminSport, SportFormValues>
      testId="admin-sports-page"
      labels={{
        title: t('admin.nav.sports'),
        create: t('admin.attributes.sports.create'),
        createTitle: t('admin.attributes.sports.createTitle'),
        editTitle: t('admin.attributes.sports.editTitle'),
        deleteTitle: t('admin.attributes.sports.deleteTitle'),
        deleteDescription: (name) => t('admin.attributes.sports.deleteDescription', { name }),
        emptyTitle: t('admin.attributes.sports.emptyTitle'),
      }}
      columns={columns}
      items={sports.data}
      isPending={sports.isPending}
      error={sports.error}
      onRetry={() => void sports.refetch()}
      getId={(sport) => sport.id}
      getName={(sport) => sport.translations.vi.name}
      schema={sportFormSchema}
      toDefaults={sportToFormValues}
      renderFields={({ form, item }) => (
        <TranslationFields form={form} idPrefix="sport" isEdit={item !== null} />
      )}
      save={save}
      remove={(sport) => deleteSport.mutateAsync(sport.id)}
      fieldByCode={ATTRIBUTE_FIELD_BY_CODE.sport}
    />
  )
}

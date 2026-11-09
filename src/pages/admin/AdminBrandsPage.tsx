import { useTranslation } from 'react-i18next'
import { AttributeCrudPage } from '@/components/admin/attributes/AttributeCrudPage'
import type { AttributeColumn } from '@/components/admin/attributes/AttributeTable'
import { BrandFields } from '@/components/admin/attributes/BrandFields'
import { ATTRIBUTE_FIELD_BY_CODE } from '@/constants/attributes'
import {
  useAdminBrands,
  useCreateAdminBrand,
  useDeleteAdminBrand,
  useUpdateAdminBrand,
} from '@/hooks/admin/useAdminBrands'
import {
  brandToFormValues,
  buildCreateBrandPayload,
  buildUpdateBrandPayload,
} from '@/lib/attributeForms'
import { brandFormSchema, type BrandFormValues } from '@/schemas/admin/attributeForms'
import type { AdminBrand } from '@/schemas/admin/brand'

export default function AdminBrandsPage() {
  const { t } = useTranslation()
  const brands = useAdminBrands()
  const createBrand = useCreateAdminBrand()
  const updateBrand = useUpdateAdminBrand()
  const deleteBrand = useDeleteAdminBrand()

  const columns: AttributeColumn<AdminBrand>[] = [
    {
      id: 'name',
      header: t('admin.attributes.columns.name'),
      render: (brand) => <span className="font-medium">{brand.name}</span>,
    },
    {
      id: 'slug',
      header: t('admin.attributes.columns.slug'),
      render: (brand) => <code className="text-xs">{brand.slug}</code>,
    },
    {
      id: 'products',
      header: t('admin.attributes.columns.products'),
      render: (brand) => brand.productCount,
    },
  ]

  async function save(values: BrandFormValues, brand: AdminBrand | null): Promise<void> {
    if (brand === null) {
      await createBrand.mutateAsync(buildCreateBrandPayload(values))
      return
    }
    const payload = buildUpdateBrandPayload(values, brand)
    if (payload !== null) {
      await updateBrand.mutateAsync({ id: brand.id, payload })
    }
  }

  return (
    <AttributeCrudPage<AdminBrand, BrandFormValues>
      testId="admin-brands-page"
      labels={{
        title: t('admin.nav.brands'),
        create: t('admin.attributes.brands.create'),
        createTitle: t('admin.attributes.brands.createTitle'),
        editTitle: t('admin.attributes.brands.editTitle'),
        deleteTitle: t('admin.attributes.brands.deleteTitle'),
        deleteDescription: (name) => t('admin.attributes.brands.deleteDescription', { name }),
        emptyTitle: t('admin.attributes.brands.emptyTitle'),
      }}
      columns={columns}
      items={brands.data}
      isPending={brands.isPending}
      error={brands.error}
      onRetry={() => void brands.refetch()}
      getId={(brand) => brand.id}
      getName={(brand) => brand.name}
      schema={brandFormSchema}
      toDefaults={brandToFormValues}
      renderFields={({ form, item }) => <BrandFields form={form} isEdit={item !== null} />}
      save={save}
      remove={(brand) => deleteBrand.mutateAsync(brand.id)}
      fieldByCode={ATTRIBUTE_FIELD_BY_CODE.brand}
    />
  )
}

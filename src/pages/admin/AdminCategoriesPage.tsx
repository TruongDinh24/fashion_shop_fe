import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { AttributeCrudPage } from '@/components/admin/attributes/AttributeCrudPage'
import type { AttributeColumn } from '@/components/admin/attributes/AttributeTable'
import { CategoryFields } from '@/components/admin/attributes/CategoryFields'
import { ATTRIBUTE_FIELD_BY_CODE, EMPTY_CELL } from '@/constants/attributes'
import {
  useAdminCategories,
  useCreateAdminCategory,
  useDeleteAdminCategory,
  useUpdateAdminCategory,
} from '@/hooks/admin/useAdminCategories'
import {
  buildCreateCategoryPayload,
  buildUpdateCategoryPayload,
  categoryToFormValues,
} from '@/lib/attributeForms'
import { buildCategoryRows } from '@/lib/categoryTree'
import { categoryFormSchema, type CategoryFormValues } from '@/schemas/admin/attributeForms'
import type { AdminCategory } from '@/schemas/admin/category'

export default function AdminCategoriesPage() {
  const { t } = useTranslation()
  const categories = useAdminCategories()
  const createCategory = useCreateAdminCategory()
  const updateCategory = useUpdateAdminCategory()
  const deleteCategory = useDeleteAdminCategory()

  const rows = useMemo(
    () => (categories.data ? buildCategoryRows(categories.data) : undefined),
    [categories.data],
  )

  const columns: AttributeColumn<AdminCategory>[] = [
    {
      id: 'name',
      header: t('admin.attributes.columns.nameVi'),
      render: (category) => (
        <span
          className={category.parentId === null ? 'font-medium' : 'pl-6 text-muted-foreground'}
          data-testid={`category-name-${category.id}`}
        >
          {category.translations.vi.name}
        </span>
      ),
    },
    {
      id: 'nameEn',
      header: t('admin.attributes.columns.nameEn'),
      render: (category) => category.translations.en?.name ?? EMPTY_CELL,
    },
    {
      id: 'slug',
      header: t('admin.attributes.columns.slugVi'),
      render: (category) => <code className="text-xs">{category.translations.vi.slug}</code>,
    },
    {
      id: 'sortOrder',
      header: t('admin.attributes.columns.sortOrder'),
      render: (category) => category.sortOrder,
    },
    {
      id: 'products',
      header: t('admin.attributes.columns.products'),
      render: (category) => category.productCount,
    },
    {
      id: 'children',
      header: t('admin.attributes.columns.children'),
      render: (category) => category.childCount,
    },
  ]

  async function save(values: CategoryFormValues, category: AdminCategory | null): Promise<void> {
    if (category === null) {
      await createCategory.mutateAsync(buildCreateCategoryPayload(values))
      return
    }
    const payload = buildUpdateCategoryPayload(values, category)
    if (payload !== null) {
      await updateCategory.mutateAsync({ id: category.id, payload })
    }
  }

  return (
    <AttributeCrudPage<AdminCategory, CategoryFormValues>
      testId="admin-categories-page"
      labels={{
        title: t('admin.nav.categories'),
        create: t('admin.attributes.categories.create'),
        createTitle: t('admin.attributes.categories.createTitle'),
        editTitle: t('admin.attributes.categories.editTitle'),
        deleteTitle: t('admin.attributes.categories.deleteTitle'),
        deleteDescription: (name) => t('admin.attributes.categories.deleteDescription', { name }),
        emptyTitle: t('admin.attributes.categories.emptyTitle'),
      }}
      columns={columns}
      items={rows}
      isPending={categories.isPending}
      error={categories.error}
      onRetry={() => void categories.refetch()}
      getId={(category) => category.id}
      getName={(category) => category.translations.vi.name}
      schema={categoryFormSchema}
      toDefaults={categoryToFormValues}
      renderFields={({ form, item, items }) => (
        <CategoryFields form={form} category={item} categories={items} />
      )}
      save={save}
      remove={(category) => deleteCategory.mutateAsync(category.id)}
      fieldByCode={ATTRIBUTE_FIELD_BY_CODE.category}
    />
  )
}

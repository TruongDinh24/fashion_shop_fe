import { Controller, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { TranslationFields } from '@/components/admin/attributes/TranslationFields'
import { FormField } from '@/components/auth/FormField'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { NO_PARENT_VALUE } from '@/constants/attributes'
import { useAttributeFieldError } from '@/hooks/admin/useAttributeFieldError'
import { getParentCandidates, isParentLocked } from '@/lib/categoryTree'
import type { AdminCategory } from '@/schemas/admin/category'
import type { CategoryFormValues } from '@/schemas/admin/attributeForms'

interface CategoryFieldsProps {
  form: UseFormReturn<CategoryFormValues>
  category: AdminCategory | null
  categories: readonly AdminCategory[]
}

export function CategoryFields({ form, category, categories }: CategoryFieldsProps) {
  const { t } = useTranslation()
  const fieldError = useAttributeFieldError(form)
  const isEdit = category !== null
  const parentLocked = isParentLocked(category)

  const parentItems = [
    { value: NO_PARENT_VALUE, label: t('admin.attributes.fields.parentNone') },
    ...getParentCandidates(categories, category).map((candidate) => ({
      value: candidate.id,
      label: candidate.translations.vi.name,
    })),
  ]

  return (
    <>
      <FormField
        id="category-parent"
        label={t('admin.attributes.fields.parent')}
        error={fieldError('parentId')}
      >
        <Controller
          control={form.control}
          name="parentId"
          render={({ field }) => (
            <Select
              value={field.value}
              items={parentItems}
              disabled={parentLocked}
              onValueChange={(value) => field.onChange(value ?? NO_PARENT_VALUE)}
            >
              <SelectTrigger
                id="category-parent"
                className="w-full"
                aria-invalid={Boolean(fieldError('parentId'))}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {parentItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {parentLocked ? (
          <p className="text-xs text-muted-foreground">
            {t('admin.attributes.fields.parentLockedHint')}
          </p>
        ) : null}
      </FormField>

      <FormField
        id="category-sort-order"
        label={t('admin.attributes.fields.sortOrder')}
        error={fieldError('sortOrder')}
      >
        <Input
          id="category-sort-order"
          type="number"
          inputMode="numeric"
          min={0}
          aria-invalid={Boolean(fieldError('sortOrder'))}
          {...form.register('sortOrder')}
        />
      </FormField>

      <TranslationFields form={form} idPrefix="category" isEdit={isEdit} />
    </>
  )
}

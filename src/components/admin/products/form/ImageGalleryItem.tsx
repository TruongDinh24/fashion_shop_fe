import { ArrowDown, ArrowUp, GripVertical, X } from 'lucide-react'
import type { DragEvent } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormField } from '@/components/auth/FormField'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useProductFormMessage } from '@/hooks/admin/useProductFormMessage'
import type { VariantOption } from '@/lib/adminVariantLabel'
import type { ProductFormValues } from '@/schemas/admin/productForm'
import { cn } from '@/lib/utils'
import { GalleryThumb } from './GalleryThumb'
import { NativeSelect } from './NativeSelect'

interface ImageGalleryItemProps {
  index: number
  total: number
  url: string
  /** Variants currently in the list, offered as link targets (shown by name, linked by SKU). */
  variantOptions: readonly VariantOption[]
  isDragging: boolean
  onMove: (from: number, to: number) => void
  onRemove: (index: number) => void
  onDragStart: (index: number) => void
  onDrop: (index: number) => void
  onDragEnd: () => void
}

export function ImageGalleryItem({
  index,
  total,
  url,
  variantOptions,
  isDragging,
  onMove,
  onRemove,
  onDragStart,
  onDrop,
  onDragEnd,
}: ImageGalleryItemProps) {
  const { t } = useTranslation()
  const message = useProductFormMessage()
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ProductFormValues>()

  const rowErrors = errors.images?.[index]
  const altError = message(rowErrors?.alt?.message)
  const urlError = message(rowErrors?.url?.message)
  const variantError = message(rowErrors?.variantSku?.message)
  const id = `product-form-image-${index}`
  const selectedSku = useWatch({ control, name: `images.${index}.variantSku` })
  // A stale link stays visible so the admin sees what is wrong instead of a silent blank.
  const options =
    selectedSku !== '' && !variantOptions.some((option) => option.sku === selectedSku)
      ? [...variantOptions, { sku: selectedSku, label: selectedSku }]
      : variantOptions

  function handleDragStart(event: DragEvent<HTMLButtonElement>) {
    event.dataTransfer.effectAllowed = 'move'
    onDragStart(index)
  }

  return (
    <li
      data-testid={`product-form-image-${index}`}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault()
        onDrop(index)
      }}
      className={cn(
        'flex flex-col gap-3 border border-border p-2 sm:flex-row',
        isDragging && 'opacity-50',
      )}
    >
      <div className="relative w-full shrink-0 sm:w-28">
        <GalleryThumb src={url} alt="" />
        {index === 0 ? (
          <Badge className="absolute left-1 top-1 uppercase" data-testid="product-form-primary-badge">
            {t('admin.products.upload.primary')}
          </Badge>
        ) : null}
      </div>

      <div className="grid min-w-0 flex-1 gap-3 sm:grid-cols-2">
        <FormField id={`${id}-alt`} label={t('admin.products.upload.altLabel')} error={altError ?? urlError}>
          <Input
            id={`${id}-alt`}
            autoComplete="off"
            className="h-10"
            aria-invalid={altError || urlError ? true : undefined}
            {...register(`images.${index}.alt`)}
          />
        </FormField>

        <FormField
          id={`${id}-variant`}
          label={t('admin.products.upload.variantLabel')}
          error={variantError}
        >
          <NativeSelect
            id={`${id}-variant`}
            aria-invalid={variantError ? true : undefined}
            {...register(`images.${index}.variantSku`)}
          >
            <option value="">{t('admin.products.upload.noVariant')}</option>
            {options.map((option) => (
              <option key={option.sku} value={option.sku}>
                {option.label}
              </option>
            ))}
          </NativeSelect>
        </FormField>
      </div>

      <div className="flex shrink-0 items-start justify-end gap-1 sm:flex-col">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          draggable
          aria-label={t('admin.products.upload.dragHandle')}
          className="cursor-grab"
          onDragStart={handleDragStart}
          onDragEnd={onDragEnd}
        >
          <GripVertical />
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon"
          disabled={index === 0}
          aria-label={t('admin.products.upload.moveUp')}
          data-testid={`${id}-up`}
          onClick={() => onMove(index, index - 1)}
        >
          <ArrowUp />
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon"
          disabled={index === total - 1}
          aria-label={t('admin.products.upload.moveDown')}
          data-testid={`${id}-down`}
          onClick={() => onMove(index, index + 1)}
        >
          <ArrowDown />
        </Button>
        <Button
          type="button"
          variant="destructive"
          size="icon"
          aria-label={t('admin.products.upload.remove')}
          data-testid={`${id}-remove`}
          onClick={() => onRemove(index)}
        >
          <X />
        </Button>
      </div>
    </li>
  )
}

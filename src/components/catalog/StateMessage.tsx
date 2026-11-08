import type { LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface StateMessageProps {
  icon: LucideIcon
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
  testId: string
  className?: string
}

export function StateMessage({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  testId,
  className,
}: StateMessageProps) {
  return (
    <div
      role="status"
      data-testid={testId}
      className={cn(
        'flex flex-col items-center justify-center gap-3 px-6 py-16 text-center',
        className,
      )}
    >
      <Icon className="size-10 text-muted-foreground" aria-hidden />
      <h2 className="font-heading text-3xl font-bold uppercase leading-tight">{title}</h2>
      <p className="max-w-md text-sm text-muted-foreground">{description}</p>
      {actionLabel && onAction ? (
        <Button size="lg" className="mt-2 px-5" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  )
}

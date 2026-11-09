import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

const SELECT_CLASS =
  'h-10 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30'

/** Native select styled like `Input`: keeps `register()` and mobile pickers working. */
export function NativeSelect({ className, ...props }: ComponentProps<'select'>) {
  return <select className={cn(SELECT_CLASS, className)} {...props} />
}

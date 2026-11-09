import type { ReactNode } from 'react'

interface FormSectionProps {
  title: string
  testId: string
  /** Right-aligned content of the header, e.g. an "add" button. */
  actions?: ReactNode
  children: ReactNode
}

export function FormSection({ title, testId, actions, children }: FormSectionProps) {
  return (
    <section data-testid={testId} className="space-y-4 border-2 border-foreground bg-card p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-heading text-xl font-bold uppercase tracking-tight">{title}</h2>
        {actions}
      </div>
      {children}
    </section>
  )
}

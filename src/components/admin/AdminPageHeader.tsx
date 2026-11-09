import type { ReactNode } from 'react'

interface AdminPageHeaderProps {
  title: string
  /** Primary action, usually a "create" button. */
  actions?: ReactNode
  testId?: string
}

export function AdminPageHeader({ title, actions, testId }: AdminPageHeaderProps) {
  return (
    <div
      data-testid={testId}
      className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-4 border-accent pb-3"
    >
      <h1 className="font-heading text-4xl font-bold uppercase leading-none tracking-tight">
        {title}
      </h1>
      {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
    </div>
  )
}

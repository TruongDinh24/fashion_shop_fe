import type { ReactNode } from 'react'

interface FilterSectionProps {
  title: string
  testId: string
  children: ReactNode
}

export function FilterSection({ title, testId, children }: FilterSectionProps) {
  return (
    <section data-testid={testId} className="flex flex-col gap-3 border-b border-border pb-5">
      <h3 className="font-heading text-lg font-bold uppercase tracking-wide">{title}</h3>
      {children}
    </section>
  )
}

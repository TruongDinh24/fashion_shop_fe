interface AuthHeadingProps {
  title: string
  subtitle: string
}

export function AuthHeading({ title, subtitle }: AuthHeadingProps) {
  return (
    <header className="mb-8 space-y-2">
      <h1 className="font-heading text-5xl font-bold uppercase leading-[1.1]">{title}</h1>
      <p className="text-sm text-muted-foreground">{subtitle}</p>
    </header>
  )
}

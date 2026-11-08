import { Link } from 'react-router'
import type { AppRoute } from '@/constants/routes'

interface AuthSwitchPromptProps {
  text: string
  linkText: string
  to: AppRoute
  testId: string
}

export function AuthSwitchPrompt({ text, linkText, to, testId }: AuthSwitchPromptProps) {
  return (
    <p className="mt-8 text-center text-sm text-muted-foreground">
      {text}{' '}
      <Link
        to={to}
        data-testid={testId}
        className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-accent"
      >
        {linkText}
      </Link>
    </p>
  )
}

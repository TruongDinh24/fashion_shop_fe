import { Eye, EyeOff } from 'lucide-react'
import { useState, type ComponentProps } from 'react'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/input'

type PasswordInputProps = Omit<ComponentProps<'input'>, 'type'>

export function PasswordInput(props: PasswordInputProps) {
  const { t } = useTranslation()
  const [isVisible, setIsVisible] = useState(false)
  const toggleLabel = isVisible ? t('auth.hidePassword') : t('auth.showPassword')

  return (
    <div className="relative">
      <Input {...props} type={isVisible ? 'text' : 'password'} className="h-11 pr-11" />
      <button
        type="button"
        aria-label={toggleLabel}
        aria-pressed={isVisible}
        data-testid={`${props.id ?? 'password'}-toggle`}
        onClick={() => setIsVisible((visible) => !visible)}
        className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground"
      >
        {isVisible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  )
}

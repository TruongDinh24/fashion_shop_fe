import { Check, XCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import {
  ORDER_PROGRESS_STEPS,
  ORDER_STATUS,
  ORDER_STATUS_LABEL_KEYS,
  type OrderStatus,
} from '@/constants/order'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import { formatDateTime } from '@/lib/formatDate'
import { cn } from '@/lib/utils'

interface OrderStatusStepperProps {
  status: OrderStatus
  cancelledAt: string | null
}

/** pending -> confirmed -> shipping -> delivered; a cancelled order replaces the steps entirely. */
export function OrderStatusStepper({ status, cancelledAt }: OrderStatusStepperProps) {
  const { t } = useTranslation()
  const lang = useCurrentLanguage()

  if (status === ORDER_STATUS.CANCELLED) {
    return (
      <div
        role="status"
        data-testid="order-cancelled"
        className="flex items-start gap-3 border-2 border-destructive bg-destructive/10 p-4"
      >
        <XCircle aria-hidden className="mt-0.5 size-5 shrink-0 text-destructive" />
        <div className="space-y-1">
          <p className="font-heading text-xl font-bold uppercase leading-none text-destructive">
            {t('orders.detail.cancelledTitle')}
          </p>
          {cancelledAt ? (
            <p className="text-sm text-muted-foreground">
              {t('orders.detail.cancelledAt', { date: formatDateTime(cancelledAt, lang) })}
            </p>
          ) : null}
        </div>
      </div>
    )
  }

  const currentIndex = ORDER_PROGRESS_STEPS.indexOf(status)

  return (
    <ol
      aria-label={t('orders.detail.progress')}
      data-testid="order-stepper"
      className="grid grid-cols-4 gap-1"
    >
      {ORDER_PROGRESS_STEPS.map((step, index) => {
        const done = index < currentIndex
        const current = index === currentIndex
        return (
          <li
            key={step}
            aria-current={current ? 'step' : undefined}
            data-testid={`order-step-${step}`}
            className="flex flex-col gap-2"
          >
            <span
              className={cn(
                'h-1.5 w-full',
                done || current ? 'bg-accent' : 'bg-muted',
              )}
            />
            <span className="flex items-center gap-1 text-[11px] font-semibold uppercase leading-tight tracking-wider sm:text-xs">
              {done ? <Check aria-hidden className="size-3.5 shrink-0 text-accent" /> : null}
              <span className={cn(!done && !current && 'text-muted-foreground')}>
                {t(ORDER_STATUS_LABEL_KEYS[step])}
              </span>
              {done ? <span className="sr-only">{t('orders.detail.stepDone')}</span> : null}
              {current ? <span className="sr-only">{t('orders.detail.stepCurrent')}</span> : null}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

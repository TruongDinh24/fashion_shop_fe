import { AlertTriangle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { CHECKOUT_FEEDBACK_KINDS } from '@/constants/order'
import type { AffectedLine, CheckoutFeedback, StockIssue } from '@/types/order'

interface CheckoutErrorBannerProps {
  feedback: CheckoutFeedback
}

function useVariantLabel(): (line: AffectedLine) => string {
  const { t } = useTranslation()
  return (line) => t('cart.variant', { color: line.colorLabel, size: line.size })
}

function StockLines({ issues }: { issues: readonly StockIssue[] }) {
  const { t } = useTranslation()
  const variantLabel = useVariantLabel()
  return (
    <ul className="list-disc space-y-0.5 pl-5">
      {issues.map((issue) => {
        const params = { name: issue.name, variant: variantLabel(issue) }
        return (
          <li key={issue.variantId} data-testid="checkout-stock-issue">
            {issue.available > 0
              ? t('checkout.stock.line', {
                  ...params,
                  requested: issue.requested,
                  available: issue.available,
                })
              : t('checkout.stock.soldOut', params)}
          </li>
        )
      })}
    </ul>
  )
}

/** Explains a failed submit. Branches on the parsed error, never on the server message. */
export function CheckoutErrorBanner({ feedback }: CheckoutErrorBannerProps) {
  const { t } = useTranslation()
  const variantLabel = useVariantLabel()

  return (
    <div
      role="alert"
      data-testid={`checkout-banner-${feedback.kind}`}
      className="flex gap-3 border-2 border-destructive bg-destructive/10 p-4 text-sm"
    >
      <AlertTriangle aria-hidden className="mt-0.5 size-5 shrink-0 text-destructive" />
      <div className="min-w-0 space-y-2">
        {feedback.kind === CHECKOUT_FEEDBACK_KINDS.STOCK ? (
          <>
            <p className="font-semibold text-destructive">{t('checkout.stock.title')}</p>
            <p>{t('checkout.stock.description')}</p>
            <StockLines issues={feedback.issues} />
          </>
        ) : null}
        {feedback.kind === CHECKOUT_FEEDBACK_KINDS.UNAVAILABLE ? (
          <>
            <p className="font-semibold text-destructive">{t('checkout.unavailable.title')}</p>
            <p>{t('checkout.unavailable.description')}</p>
            <ul className="list-disc space-y-0.5 pl-5">
              {feedback.lines.map((line) => (
                <li key={line.variantId} data-testid="checkout-unavailable-line">
                  {line.name} ({variantLabel(line)})
                </li>
              ))}
            </ul>
          </>
        ) : null}
        {feedback.kind === CHECKOUT_FEEDBACK_KINDS.ERROR ? (
          <>
            <p className="font-semibold text-destructive">{t(feedback.messageKey)}</p>
            {feedback.requestId ? (
              <p className="break-all text-xs text-muted-foreground">
                {t('checkout.requestId', { id: feedback.requestId })}
              </p>
            ) : null}
          </>
        ) : null}
      </div>
    </div>
  )
}

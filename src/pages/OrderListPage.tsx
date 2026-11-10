import { AlertCircle, Loader2, PackageOpen } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Navigate, useNavigate, useSearchParams } from 'react-router'
import { Pagination } from '@/components/catalog/Pagination'
import { StateMessage } from '@/components/catalog/StateMessage'
import { OrderListItem } from '@/components/orders/OrderListItem'
import { OrderStatusTabs } from '@/components/orders/OrderStatusTabs'
import { DEFAULT_PAGE, MAX_PAGE } from '@/constants/catalog'
import { ORDER_LIST_PARAM, ORDERS_PAGE_SIZE, type OrderStatus } from '@/constants/order'
import { ROUTES } from '@/constants/routes'
import { useMyOrders } from '@/hooks/useMyOrders'
import { orderStatusSchema } from '@/schemas/order'

function parsePage(raw: string | null): number {
  const page = Number(raw)
  return Number.isSafeInteger(page) && page >= DEFAULT_PAGE ? Math.min(page, MAX_PAGE) : DEFAULT_PAGE
}

function buildListParams(status: OrderStatus | null, page: number): URLSearchParams {
  const params = new URLSearchParams()
  if (status) {
    params.set(ORDER_LIST_PARAM.STATUS, status)
  }
  if (page > DEFAULT_PAGE) {
    params.set(ORDER_LIST_PARAM.PAGE, String(page))
  }
  return params
}

function parseStatus(raw: string | null): OrderStatus | null {
  const parsed = orderStatusSchema.safeParse(raw)
  return parsed.success ? parsed.data : null
}

export default function OrderListPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const status = parseStatus(searchParams.get(ORDER_LIST_PARAM.STATUS))
  const page = parsePage(searchParams.get(ORDER_LIST_PARAM.PAGE))
  const { data, error, isPending, isPlaceholderData, refetch } = useMyOrders({
    page,
    limit: ORDERS_PAGE_SIZE,
    status,
  })

  /** Status tabs replace the entry so Back does not step through every tab click. */
  const writeParams = (nextStatus: OrderStatus | null, nextPage: number, replace = false) => {
    setSearchParams(buildListParams(nextStatus, nextPage), { replace })
  }

  // A page past the end (hand-edited URL, or orders gone): jump to the last page instead.
  const lastPage = data?.pagination.totalPages ?? 0
  if (data && !isPlaceholderData && data.items.length === 0 && lastPage > 0 && page > lastPage) {
    return <Navigate replace to={{ search: `?${buildListParams(status, lastPage).toString()}` }} />
  }

  const renderBody = () => {
    if (error) {
      return (
        <StateMessage
          icon={AlertCircle}
          testId="orders-error"
          title={t('orders.error.title')}
          description={t('orders.error.description')}
          actionLabel={t('orders.error.retry')}
          onAction={() => void refetch()}
        />
      )
    }
    if (isPending) {
      return (
        <div role="status" data-testid="orders-loading" className="flex justify-center py-16">
          <Loader2 aria-hidden className="size-6 animate-spin" />
        </div>
      )
    }
    if (data.pagination.total === 0) {
      return (
        <StateMessage
          icon={PackageOpen}
          testId="orders-empty"
          title={t('orders.empty.title')}
          description={
            status ? t('orders.empty.filteredDescription') : t('orders.empty.description')
          }
          actionLabel={t('orders.empty.action')}
          onAction={() => void navigate(ROUTES.HOME)}
        />
      )
    }
    return (
      <div className="space-y-8">
        <ul
          data-testid="orders-list"
          aria-busy={isPlaceholderData || undefined}
          className={isPlaceholderData ? 'space-y-3 opacity-60' : 'space-y-3'}
        >
          {data.items.map((order) => (
            <OrderListItem key={order.code} order={order} />
          ))}
        </ul>
        <Pagination
          pagination={data.pagination}
          currentPage={page}
          onPageChange={(next) => writeParams(status, next)}
        />
      </div>
    )
  }

  return (
    <section data-testid="orders-page" className="mx-auto max-w-4xl space-y-6">
      <h1 className="font-heading text-5xl font-bold uppercase leading-none tracking-tight">
        {t('orders.title')}
      </h1>
      <OrderStatusTabs
        value={status}
        onChange={(next) => writeParams(next, DEFAULT_PAGE, true)}
      />
      {renderBody()}
    </section>
  )
}

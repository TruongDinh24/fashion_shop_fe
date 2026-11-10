import type { adminOrdersVi } from './adminOrders.vi'

/** Admin order-management texts (English). Same keys as `adminOrdersVi`. */
export const adminOrdersEn: typeof adminOrdersVi = {
  list: {
    resultCount_one: '{{count}} order',
    resultCount_other: '{{count}} orders',
    refreshFailed: 'Could not refresh the list. Showing the last loaded data.',
    search: {
      label: 'Search orders',
      placeholder: 'Order code, phone or email...',
    },
    filters: {
      status: 'Status',
      allStatuses: 'All statuses',
      from: 'From',
      to: 'To',
      sort: 'Sort',
      clear: 'Clear filters',
    },
    sort: {
      newest: 'Newest',
      oldest: 'Oldest',
      totalDesc: 'Total: high to low',
      totalAsc: 'Total: low to high',
    },
    columns: {
      code: 'Order',
      customer: 'Customer',
      status: 'Status',
      items: 'Items',
      total: 'Total',
      createdAt: 'Placed',
    },
    empty: {
      title: 'No orders',
      description: 'There are no orders yet.',
      filteredDescription: 'No orders match these filters.',
    },
    rangeInvalid: {
      title: 'Invalid date range',
      description: '"From" must be on or before "To".',
      action: 'Clear dates',
    },
    error: {
      title: 'Could not load orders',
    },
  },
  detail: {
    title: 'Order {{code}}',
    back: 'All orders',
    error: 'Could not load the order',
    items_one: 'Items ({{count}})',
    items_other: 'Items ({{count}})',
    customer: 'Ordering account',
    customerName: 'Full name',
    customerEmail: 'Email',
    timeline: 'Timeline',
    createdAt: 'Placed',
    updatedAt: 'Last updated',
    cancelledAt: 'Cancelled',
    locale: 'Order language',
  },
  notFound: {
    title: 'Order not found',
    description: 'The order code is wrong or the order does not exist.',
    action: 'Back to orders',
  },
  status: {
    title: 'Update status',
    final: 'This order is in a final status and cannot be changed.',
    success: 'Order {{code}} is now "{{status}}".',
    conflict: 'Could not change the status: the order was just updated. It has been reloaded.',
    conflictAllowed: 'Allowed next statuses: {{allowed}}.',
    conflictNone: 'This order cannot move to any other status.',
  },
  actions: {
    toPending: 'Move back to pending',
    toConfirmed: 'Confirm order',
    toShipping: 'Start shipping',
    toDelivered: 'Mark as delivered',
    toCancelled: 'Cancel order',
  },
  confirm: {
    description: 'Move order {{code}} from "{{from}}" to "{{to}}"?',
    cancelWarning: 'Items will be returned to stock. A cancelled order cannot be restored.',
    deliveredWarning: 'Delivered is a final status and cannot be changed afterwards.',
    confirm: 'Confirm',
    updating: 'Updating...',
    dismiss: 'Go back',
  },
}

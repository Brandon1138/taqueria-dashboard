import type { Order, OrderStatus } from '../types/order';

export type StatusFilter = OrderStatus | 'all';

export function filterOrdersByStatus(orders: Order[], status: StatusFilter): Order[] {
  if (status === 'all') return orders;
  return orders.filter((o) => o.status === status);
}

export function searchOrders(orders: Order[], query: string): Order[] {
  const q = query.trim().toLowerCase();
  if (!q) return orders;
  return orders.filter((o) =>
    o.customerName?.toLowerCase().includes(q) || o.orderId?.toLowerCase().includes(q)
  );
}

export function filterOrdersByDateRange(
  orders: Order[],
  startDate: Date | null,
  endDate: Date | null
): Order[] {
  if (!startDate && !endDate) return orders;
  const start = startDate ? startDate.getTime() : Number.NEGATIVE_INFINITY;
  const end = endDate ? endDate.getTime() : Number.POSITIVE_INFINITY;
  return orders.filter((o) => {
    const t = new Date(o.timestamp).getTime();
    return t >= start && t <= end;
  });
}

export function getQuickDateRange(preset: 'today' | 'last7days' | 'last30days' | 'thisMonth') {
  const now = new Date();
  const endDate = new Date();
  let startDate = new Date();
  switch (preset) {
    case 'today':
      startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
      break;
    case 'last7days':
      startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      break;
    case 'last30days':
      startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      break;
    case 'thisMonth':
      startDate = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
      break;
  }
  return { startDate, endDate };
}

export function combineFilters(
  orders: Order[],
  status: StatusFilter,
  query: string,
  startDate?: Date | null,
  endDate?: Date | null
): Order[] {
  const byStatusAndSearch = searchOrders(filterOrdersByStatus(orders, status), query);
  if (typeof startDate !== 'undefined' || typeof endDate !== 'undefined') {
    return filterOrdersByDateRange(byStatusAndSearch, startDate ?? null, endDate ?? null);
  }
  return byStatusAndSearch;
}

export function getOrderStatusCounts(orders: Order[]) {
  const counts = {
    all: orders.length,
    pending: 0,
    preparing: 0,
    ready: 0,
    delivered: 0,
    cancelled: 0,
  } as Record<'all' | OrderStatus, number>;

  for (const o of orders) {
    if (o.status in counts) counts[o.status] += 1;
  }

  return counts as {
    all: number;
    pending: number;
    preparing: number;
    ready: number;
    delivered: number;
    cancelled: number;
  };
}

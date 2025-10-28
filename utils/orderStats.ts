import { Order, OrderStats, OrderStatus } from '@/types/order';

export const getOrdersByStatus = (orders: Order[], status: OrderStatus) =>
  orders.filter((o) => o.status === status);

export const getOrdersByDateRange = (orders: Order[], start: Date, end: Date) => {
  const s = start.getTime();
  const e = end.getTime();
  return orders.filter((o) => {
    const t = new Date(o.timestamp).getTime();
    return t >= s && t <= e;
  });
};

export const calculateOrderStats = (orders: Order[]): OrderStats => {
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === 'pending').length;
  const completedOrders = orders.filter((o) => o.status === 'delivered').length;
  const totalRevenue = orders
    .filter((o) => o.status === 'delivered')
    .reduce((sum, o) => sum + o.totalPrice, 0);
  const averageOrderValue = completedOrders > 0 ? totalRevenue / completedOrders : 0;

  return {
    totalOrders,
    pendingOrders,
    completedOrders,
    totalRevenue,
    averageOrderValue,
  };
};

export const formatCurrency = (amount: number) => `${amount.toFixed(2)} RON`;


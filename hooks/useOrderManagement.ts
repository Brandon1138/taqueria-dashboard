import { useState, useCallback } from 'react';
import type { Order, OrderStatus, StatusHistoryEntry } from '../types/order';

export function useOrderManagement(initialOrders: Order[]) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);

  const updateOrderStatus = useCallback((id: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== id) return o;
        const newEntry: StatusHistoryEntry = {
          status: newStatus,
          timestamp: new Date().toISOString(),
          updatedBy: 'Dashboard User',
        };
        const history = [...(o.statusHistory ?? []), newEntry].sort(
          (a, b) => new Date(a.timestamp as any).getTime() - new Date(b.timestamp as any).getTime()
        );
        return { ...o, status: newStatus, statusHistory: history };
      })
    );
  }, []);

  const getOrderById = useCallback((orderId: string) => {
    return orders.find((o) => o.orderId === orderId) ?? null;
  }, [orders]);

  return { orders, updateOrderStatus, getOrderById };
}

export default useOrderManagement;

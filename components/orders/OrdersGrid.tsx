import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import StatusDropdown from './StatusDropdown';
import type { Order, OrderStatus } from '../../types/order';
import { formatCurrency } from '../../utils/orderStats';
import { formatRelativeTime } from '../../utils/dateFormat';
import EmptyState from '../ui/EmptyState';

interface OrdersGridProps {
  orders: Order[];
  onStatusChange: (id: string, newStatus: OrderStatus) => void;
  onOrderClick?: (order: Order) => void;
}

const OrdersGrid: React.FC<OrdersGridProps> = ({ orders, onStatusChange, onOrderClick }) => {
  if (!orders.length) {
    return (
      <EmptyState
        icon={<svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>}
        title="No orders found"
        description="Try adjusting your filters"
      />
    );
  }

  const statusLabel = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {orders.map((order, idx) => {
        const items = order.items ?? [];
        const preview = items.slice(0, 3).map((it) => it.name).join(', ');
        const remaining = items.length - 3;
        return (
          <Card
            key={order.orderId}
            hoverable
            onClick={() => onOrderClick && onOrderClick(order)}
            className="cursor-pointer p-4 transform transition-all hover:-translate-y-2 hover:scale-[1.02] hover:rotate-1 shadow-paper hover:shadow-paper-lg"
            style={{ animation: 'fadeInUp 0.5s ease-out both', animationDelay: `${idx * 100}ms` }}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-mono font-bold text-amber-300">{order.orderId}</div>
                <div className="text-lg font-semibold text-white">{order.customerName}</div>
                <div className="text-sm text-neutral-400 line-clamp-2">{order.customerAddress}</div>
              </div>
              <Badge
                status={order.status}
                label={statusLabel(order.status)}
                className={[
                  'font-mono uppercase',
                  (order.status === 'pending' || order.status === 'preparing') ? 'animate-pulse-slow' : '',
                ].join(' ')}
              />
            </div>

            <div className="mt-3 text-sm text-neutral-300">
              {preview}
              {remaining > 0 && <span className="text-neutral-400"> + {remaining} more</span>}
            </div>

            <div className="mt-3 flex items-center justify-between">
              <div className="font-mono text-amber-300">{formatCurrency(order.totalPrice)}</div>
              <div className="text-xs text-neutral-500" title={new Date(order.timestamp).toLocaleString()}>
                {formatRelativeTime(order.timestamp)}
              </div>
            </div>

            <div className="mt-4">
              <StatusDropdown currentStatus={order.status} id={order.id} onStatusChange={onStatusChange} />
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default OrdersGrid;

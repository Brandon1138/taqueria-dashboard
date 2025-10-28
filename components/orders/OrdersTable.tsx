import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import StatusDropdown from './StatusDropdown';
import type { Order, OrderStatus } from '../../types/order';
import { formatRelativeTime } from '../../utils/dateFormat';
import { formatCurrency } from '../../utils/orderStats';
import EmptyState from '../ui/EmptyState';

interface OrdersTableProps {
  orders: Order[];
  onStatusChange: (id: string, newStatus: OrderStatus) => void;
  onOrderClick?: (order: Order) => void;
}

const OrdersTable: React.FC<OrdersTableProps> = ({ orders, onStatusChange, onOrderClick }) => {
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
    <Card hoverable={false} className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead className="bg-neutral-700/50 text-neutral-300 uppercase text-xs tracking-wider font-mono">
          <tr>
            <th className="px-4 py-3">Order ID</th>
            <th className="px-4 py-3">Customer</th>
            <th className="px-4 py-3">Address</th>
            <th className="px-4 py-3">Items</th>
            <th className="px-4 py-3">Total</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Timestamp</th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {orders.map((order, idx) => (
            <tr
              key={order.orderId}
              onClick={() => onOrderClick && onOrderClick(order)}
              className="cursor-pointer border-b border-neutral-700/30 hover:bg-neutral-700/30 transition-colors transform hover:scale-[1.01] duration-200"
              style={{ animation: 'fadeInUp 0.4s ease-out both', animationDelay: `${idx * 50}ms` }}
            >
              <td className="px-4 py-3 font-bold text-amber-300 font-mono">{order.orderId}</td>
              <td className="px-4 py-3 text-white">{order.customerName}</td>
              <td className="px-4 py-3 text-neutral-400 max-w-[280px] truncate">{order.customerAddress}</td>
              <td className="px-4 py-3 text-neutral-300">{order.items?.length ?? 0} items</td>
              <td className="px-4 py-3 font-mono text-amber-300">{formatCurrency(order.totalPrice)}</td>
              <td className="px-4 py-3">
                <Badge status={order.status} label={statusLabel(order.status)} className="font-mono uppercase" />
              </td>
              <td className="px-4 py-3 text-neutral-400" title={new Date(order.timestamp).toLocaleString()}>
                {formatRelativeTime(order.timestamp)}
              </td>
              <td className="px-4 py-3">
                <StatusDropdown currentStatus={order.status} id={order.id} onStatusChange={onStatusChange} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
};

export default OrdersTable;

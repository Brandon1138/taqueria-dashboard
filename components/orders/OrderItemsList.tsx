import React, { useMemo } from 'react';
import type { OrderItem } from '../../types/order';
import { formatCurrency } from '../../utils/orderStats';

interface OrderItemsListProps {
  items: OrderItem[];
}

const InfoIcon: React.FC<React.SVGAttributes<SVGElement>> = (props) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <circle cx="12" cy="16" r="1" />
  </svg>
);

export const OrderItemsList: React.FC<OrderItemsListProps> = ({ items }) => {
  const total = useMemo(() => items.reduce((sum, it) => sum + it.quantity * it.price, 0), [items]);

  return (
    <div
      style={{ backgroundImage: "url('https://transparenttextures.com/patterns/concrete-wall.png')" }}
      className="rounded-md overflow-hidden border border-neutral-700/40"
    >
      <table className="w-full text-left border-collapse">
        <thead className="bg-neutral-700/50 text-neutral-300 uppercase text-xs tracking-wider font-mono">
          <tr>
            <th className="px-4 py-3">Item Name</th>
            <th className="px-4 py-3">Quantity</th>
            <th className="px-4 py-3">Unit Price</th>
            <th className="px-4 py-3">Subtotal</th>
            <th className="px-4 py-3">Special Instructions</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {items.map((it) => (
            <tr key={`${it.productId}-${it.name}`} className="border-b border-neutral-700/30 hover:bg-neutral-700/20 transition-colors">
              <td className="px-4 py-3">
                <div className="text-white font-semibold">{it.name}</div>
                {it.specialInstructions && (
                  <div className="mt-1 text-xs text-neutral-400 flex items-center gap-1">
                    <InfoIcon className="text-neutral-500" />
                    <span>{it.specialInstructions}</span>
                  </div>
                )}
              </td>
              <td className="px-4 py-3 font-mono text-neutral-300">x{it.quantity}</td>
              <td className="px-4 py-3 font-mono text-amber-300">{formatCurrency(it.price)}</td>
              <td className="px-4 py-3 font-mono text-amber-300">{formatCurrency(it.price * it.quantity)}</td>
              <td className="px-4 py-3 text-neutral-400">{it.specialInstructions ? it.specialInstructions : '-'}</td>
            </tr>
          ))}
          <tr>
            <td className="px-4 py-3 text-right font-bold" colSpan={3}>Total</td>
            <td className="px-4 py-3 font-bold font-mono text-amber-300">{formatCurrency(total)}</td>
            <td className="px-4 py-3" />
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default OrderItemsList;


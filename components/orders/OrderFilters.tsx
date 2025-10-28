import React from 'react';
import { Button } from '../ui/Button';
import type { OrderStatus } from '../../types/order';

type StatusFilter = OrderStatus | 'all';

interface StatusCounts {
  all: number;
  pending: number;
  preparing: number;
  ready: number;
  delivered: number;
  cancelled: number;
}

interface OrderFiltersProps {
  selectedStatus: StatusFilter;
  onStatusChange: (status: StatusFilter) => void;
  statusCounts: StatusCounts;
}

const STATUS_OPTIONS: { key: StatusFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'preparing', label: 'Preparing' },
  { key: 'ready', label: 'Ready' },
  { key: 'delivered', label: 'Delivered' },
  { key: 'cancelled', label: 'Cancelled' },
];

export function OrderFilters({ selectedStatus, onStatusChange, statusCounts }: OrderFiltersProps) {
  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-3 border-2 border-dashed border-neutral-700 p-4 rounded-lg bg-neutral-800">
        {STATUS_OPTIONS.map((opt) => {
          const active = selectedStatus === opt.key;
          const count = statusCounts[opt.key as keyof StatusCounts] ?? 0;
          return (
            <Button
              key={opt.key}
              variant={active ? 'primary' : 'secondary'}
              className={[
                'font-mono uppercase tracking-wide',
                'transition-transform duration-150',
                'hover:-translate-y-1',
                active ? 'hover:rotate-2' : 'hover:-rotate-2',
              ].join(' ')}
              onClick={() => onStatusChange(opt.key)}
            >
              <span className="flex items-center gap-2">
                <span>{opt.label}</span>
                <span className="text-xs text-neutral-400">({count})</span>
              </span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}

export default OrderFilters;


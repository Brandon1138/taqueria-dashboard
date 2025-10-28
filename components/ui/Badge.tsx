import React, { useMemo } from 'react';
import { OrderStatus } from '@/types/order';

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ');

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: OrderStatus;
  label?: string;
}

const statusStyles: Record<OrderStatus, string> = {
  pending: 'bg-amber-500',
  preparing: 'bg-blue-600',
  ready: 'bg-green-600',
  delivered: 'bg-neutral-600',
  cancelled: 'bg-red-600',
};

export const Badge: React.FC<BadgeProps> = ({ status, label, className, ...props }) => {
  const rotation = useMemo(() => (Math.random() - 0.5) * 4, []); // -2..2deg

  return (
    <span style={{ transform: `rotate(${rotation}deg)` }} className={cn('inline-block', className)} {...props}>
      <span
        className={cn(
          'inline-block font-mono uppercase tracking-wider text-xs font-bold px-3 py-1 rounded border border-black/20',
          'transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:scale-110 shadow',
          statusStyles[status],
        )}
      >
        {label ?? status}
      </span>
    </span>
  );
};

export default Badge;

import React from 'react';
import type { OrderStatus, StatusHistoryEntry } from '../../types/order';
import { formatRelativeTime } from '../../utils/dateFormat';

const statusColor: Record<OrderStatus, string> = {
  pending: 'bg-amber-500 text-amber-200',
  preparing: 'bg-blue-600 text-blue-200',
  ready: 'bg-green-600 text-green-200',
  delivered: 'bg-neutral-600 text-neutral-200',
  cancelled: 'bg-red-600 text-red-200',
};

const statusIcon = (status: OrderStatus) => {
  switch (status) {
    case 'pending':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12,6 12,12 16,14" />
        </svg>
      );
    case 'preparing':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2l2 7h7l-5.5 4 2 7-5.5-4-5.5 4 2-7L3 9h7z" />
        </svg>
      );
    case 'ready':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
    case 'delivered':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 7h13v10H3zM16 10h4l1 3v4h-5z" />
        </svg>
      );
    case 'cancelled':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="18" y1="6" x2="6" y2="18" />
        </svg>
      );
  }
};

interface OrderTimelineProps {
  statusHistory: StatusHistoryEntry[];
  currentStatus: OrderStatus;
}

export const OrderTimeline: React.FC<OrderTimelineProps> = ({ statusHistory, currentStatus }) => {
  const entries = [...statusHistory].sort(
    (a, b) => new Date(a.timestamp as any).getTime() - new Date(b.timestamp as any).getTime()
  );
  return (
    <div className="relative">
      <div className="absolute left-2 top-0 bottom-0 border-l-2 border-neutral-600" />
      <div className="flex flex-col gap-4">
        {entries.map((entry, idx) => {
          const isCurrent = entry.status === currentStatus && idx === entries.length - 1;
          const rotate = idx % 2 === 0 ? 'rotate-1' : '-rotate-1';
          return (
            <div
              key={`${entry.status}-${idx}`}
              className="relative pl-8 group transition-transform duration-200 hover:translate-x-1 hover:scale-[1.03]"
              style={{ transformOrigin: 'left center' }}
            >
              <span
                className={[
                  'absolute left-0 top-1 w-4 h-4 rounded-full shadow',
                  statusColor[entry.status].split(' ')[0],
                  isCurrent ? 'ring-2 ring-white/40 animate-pulse' : '',
                ].join(' ')}
              />
              <div className={[ 'inline-block px-2 py-1 rounded font-mono uppercase text-xs shadow', statusColor[entry.status], rotate ].join(' ')}>
                <span className="inline-flex items-center gap-2">
                  {statusIcon(entry.status)}
                  <span>{entry.status}</span>
                </span>
              </div>
              <div className="mt-1 text-xs text-neutral-400">{formatRelativeTime(entry.timestamp)}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderTimeline;


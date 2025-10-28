import React, { useEffect, useRef, useState } from 'react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import type { OrderStatus } from '../../types/order';

interface StatusDropdownProps {
  currentStatus: OrderStatus;
  id: string;
  onStatusChange: (id: string, newStatus: OrderStatus) => void;
}

const STATUS_FLOW: OrderStatus[] = ['pending', 'preparing', 'ready', 'delivered'];
const ALL_STATUSES: OrderStatus[] = ['pending', 'preparing', 'ready', 'delivered', 'cancelled'];

export default function StatusDropdown({ currentStatus, id, onStatusChange }: StatusDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const apply = (status: OrderStatus) => {
    onStatusChange(id, status);
    setOpen(false);
  };

  const statusLabel = (s: OrderStatus) => s.charAt(0).toUpperCase() + s.slice(1);

  return (
    <div className="relative inline-block text-left" ref={ref}>
      <Button
        variant="outline"
        className="font-mono uppercase tracking-wide px-3 py-1.5"
        onClick={() => setOpen((v) => !v)}
      >
        {statusLabel(currentStatus)}
        <svg className="ml-2 inline-block" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </Button>

      {open && (
        <div className="absolute z-50 mt-2 w-64 origin-top-right rounded-lg border-2 border-neutral-700 bg-neutral-800 shadow-lg p-3">
          <div className="mb-3">
            <div className="flex items-center justify-between text-xs text-neutral-400 font-mono uppercase">
              {STATUS_FLOW.map((s, i) => (
                <React.Fragment key={s}>
                  <span className="flex items-center gap-1">
                    <Badge status={s} label={statusLabel(s)} className="px-2 py-0.5" />
                    {currentStatus === s && (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    )}
                  </span>
                  {i < STATUS_FLOW.length - 1 && <span className="mx-1">→</span>}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            {ALL_STATUSES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => apply(s)}
                className={`flex items-center justify-between w-full rounded-md px-3 py-2 text-sm font-mono uppercase tracking-wide transition-colors hover:bg-neutral-700 ${
                  s === currentStatus ? 'text-amber-300' : 'text-neutral-200'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Badge status={s} label={statusLabel(s)} className="px-2 py-0.5" />
                </span>
                {s === currentStatus && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

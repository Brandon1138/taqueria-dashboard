import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import Card from '../ui/Card';
import { Button } from '../ui/Button';
import OrderItemsList from './OrderItemsList';
import OrderTimeline from './OrderTimeline';
import PrintOrderView from './PrintOrderView';
import StatusDropdown from './StatusDropdown';
import type { Order, OrderStatus } from '../../types/order';
import { formatCurrency } from '../../utils/orderStats';
import { usePrintOrder } from '../../hooks/usePrintOrder';

interface OrderDetailsModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange?: (id: string, newStatus: OrderStatus) => void;
}

const XIcon: React.FC<React.SVGAttributes<SVGElement>> = (props) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const LocationIcon: React.FC<React.SVGAttributes<SVGElement>> = (props) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M12 21s-6-4.35-6-10a6 6 0 1112 0c0 5.65-6 10-6 10z" />
    <circle cx="12" cy="11" r="2" />
  </svg>
);

export const OrderDetailsModal: React.FC<OrderDetailsModalProps> = ({ order, isOpen, onClose, onStatusChange }) => {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const { printOrder, isPrinting } = usePrintOrder(order);

  const subtotal = useMemo(() => (order?.items ?? []).reduce((s, it) => s + it.price * it.quantity, 0), [order]);

  const onOverlayClick = useCallback((e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  }, [onClose]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  if (!isOpen || !order) return null;

  return (
    <div
      ref={overlayRef}
      onClick={onOverlayClick}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        className="max-w-4xl w-full transform transition-all duration-300"
        style={{ opacity: 0, transform: 'translateY(50px)', animation: 'fadeInUp 0.3s ease-out forwards' }}
      >
        <Card hoverable={false} className="p-4 md:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="font-mono text-amber-300 text-sm">Order</div>
              <h2 className="text-2xl font-mono text-white">{order.orderId}</h2>
            </div>
            <button onClick={onClose} aria-label="Close" className="text-neutral-300 hover:text-white transition">
              <XIcon />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-mono text-neutral-300">Customer Information</h3>
              <div className="mt-2 text-sm text-neutral-300">
                <div className="text-white font-semibold">{order.customerName}</div>
                <div className="mt-1 text-neutral-400">{order.customerPhone}</div>
                <div className="mt-1 flex items-start gap-2 text-neutral-400">
                  <LocationIcon className="mt-0.5" />
                  <span>{order.customerAddress}</span>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-mono text-neutral-300">Order Items</h3>
                <div className="mt-2">
                  <OrderItemsList items={order.items ?? []} />
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-mono text-neutral-300">Order Summary</h3>
                <div className="mt-2 text-sm text-neutral-300 space-y-1">
                  <div className="flex items-center justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono text-amber-300">{formatCurrency(subtotal)}</span>
                  </div>
                  {order.estimatedDeliveryTime && (
                    <div className="flex items-center justify-between text-neutral-400">
                      <span>Estimated delivery</span>
                      <span>{new Date(order.estimatedDeliveryTime).toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between font-semibold">
                    <span>Total</span>
                    <span className="font-mono text-amber-300">{formatCurrency(order.totalPrice)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-mono text-neutral-300">Status Timeline</h3>
              <div className="mt-2 p-3 rounded-lg border border-neutral-700/40">
                <OrderTimeline statusHistory={order.statusHistory ?? []} currentStatus={order.status} />
              </div>

              {order.notes && (
                <div className="mt-6">
                  <h3 className="font-mono text-neutral-300">Notes</h3>
                  <div className="mt-2 text-sm text-neutral-400">{order.notes}</div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="secondary" onClick={printOrder}>Print</Button>
                {onStatusChange && (
                  <StatusDropdown id={order.id} currentStatus={order.status} onStatusChange={onStatusChange} />
                )}
                <Button variant="outline" onClick={onClose}>Close</Button>
              </div>
            </div>
          </div>
        </Card>
        {/* Hidden print-only content */}
        {order && isPrinting && <PrintOrderView order={order} />}
      </div>
    </div>
  );
};

export default OrderDetailsModal;


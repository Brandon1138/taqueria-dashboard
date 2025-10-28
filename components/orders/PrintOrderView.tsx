import React from 'react';
import type { Order } from '../../types/order';

interface PrintOrderViewProps {
  order: Order;
}

export const PrintOrderView: React.FC<PrintOrderViewProps> = ({ order }) => {
  const items = order.items ?? [];
  const created = new Date(order.createdAt);
  return (
    <div className="hidden print:block">
      <div className="print:p-6 print:bg-white print:text-black">
        <header className="mb-4">
          <h1 style={{ fontFamily: 'system-ui, Arial, sans-serif' }} className="text-2xl font-bold">
            Taqueria — Order Receipt
          </h1>
          <div className="text-sm" style={{ fontFamily: 'system-ui, Arial, sans-serif' }}>
            <div>Contact: +40 700 000 000</div>
            <div>Email: orders@taqueria.example</div>
          </div>
        </header>

        <section className="mb-3">
          <div className="text-sm" style={{ fontFamily: 'system-ui, Arial, sans-serif' }}>
            <div><strong>Order ID:</strong> {order.orderId}</div>
            <div><strong>Status:</strong> {order.status}</div>
            <div><strong>Timestamp:</strong> {created.toLocaleString()}</div>
          </div>
        </section>

        <section className="mb-3">
          <h2 className="font-bold" style={{ fontFamily: 'system-ui, Arial, sans-serif' }}>Customer</h2>
          <div className="text-sm" style={{ fontFamily: 'system-ui, Arial, sans-serif' }}>
            <div>{order.customerName}</div>
            <div>{order.customerPhone}</div>
            <div>{order.customerAddress}</div>
          </div>
        </section>

        <section className="mb-3">
          <h2 className="font-bold" style={{ fontFamily: 'system-ui, Arial, sans-serif' }}>Items</h2>
          <table className="w-full text-left border-collapse" style={{ fontFamily: 'system-ui, Arial, sans-serif' }}>
            <thead>
              <tr>
                <th className="border-b border-black/20 py-1">Item</th>
                <th className="border-b border-black/20 py-1">Qty</th>
                <th className="border-b border-black/20 py-1">Unit</th>
                <th className="border-b border-black/20 py-1">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it.productId}>
                  <td className="py-1">{it.name}</td>
                  <td className="py-1">{it.quantity}</td>
                  <td className="py-1">{it.price.toFixed(2)} RON</td>
                  <td className="py-1">{(it.price * it.quantity).toFixed(2)} RON</td>
                </tr>
              ))}
              <tr>
                <td className="py-1 text-right font-bold" colSpan={3}>Total</td>
                <td className="py-1 font-bold">{order.totalPrice.toFixed(2)} RON</td>
              </tr>
            </tbody>
          </table>
        </section>

        {order.notes && (
          <section className="mb-3">
            <h2 className="font-bold" style={{ fontFamily: 'system-ui, Arial, sans-serif' }}>Notes</h2>
            <p className="text-sm" style={{ fontFamily: 'system-ui, Arial, sans-serif' }}>{order.notes}</p>
          </section>
        )}

        <footer className="mt-6 text-center" style={{ fontFamily: 'system-ui, Arial, sans-serif' }}>
          Thank you for your order!
        </footer>
      </div>
    </div>
  );
};

export default PrintOrderView;


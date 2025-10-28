import React, { useEffect, useMemo, useState } from 'react';
import Head from 'next/head';
import DashboardLayout from '../components/DashboardLayout';
import OrderFilters from '../components/orders/OrderFilters';
import SearchBar from '../components/orders/SearchBar';
import OrdersTable from '../components/orders/OrdersTable';
import OrdersGrid from '../components/orders/OrdersGrid';
import { useOrderManagement } from '../hooks/useOrderManagement';
import { combineFilters, getOrderStatusCounts, searchOrders } from '../utils/orderFilters';
import type { Order, OrderStatus } from '../types/order';
import mockOrders from '../data/mockOrders';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import ErrorBoundary from '../components/ui/ErrorBoundary';
import DateRangePicker from '../components/orders/DateRangePicker';
import OrderDetailsModal from '../components/orders/OrderDetailsModal';
import { Button } from '../components/ui/Button';

export default function OrdersPage() {
  const { orders, updateOrderStatus, getOrderById } = useOrderManagement(mockOrders);
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Simulate initial loading
  useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(t);
  }, []);

  const filteredOrders = useMemo(
    () => combineFilters(orders, selectedStatus, searchQuery, startDate, endDate),
    [orders, selectedStatus, searchQuery, startDate, endDate]
  );

  const statusCounts = useMemo(() => getOrderStatusCounts(searchOrders(orders, searchQuery)), [orders, searchQuery]);

  const handleOrderClick = (order: Order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const refresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 500);
  };

  // If navigated with orderId query param, open modal
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('orderId');
    if (id) {
      const found = getOrderById(id);
      if (found) {
        setSelectedOrder(found);
        setIsModalOpen(true);
      }
    }
  }, [getOrderById]);

  return (
    <DashboardLayout>
      <Head>
        <title>Orders Management - Taqueria Dashboard</title>
      </Head>
      <ErrorBoundary>
        <div className="px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-mono uppercase bg-gradient-to-r from-red-900 to-red-700 bg-clip-text text-transparent drop-shadow">
              Orders Management
            </h1>
            <Button variant="secondary" onClick={refresh}>Refresh</Button>
          </div>

          <div className="mt-6 space-y-4 transition-smooth">
            <DateRangePicker
              startDate={startDate}
              endDate={endDate}
              onStartDateChange={setStartDate}
              onEndDateChange={setEndDate}
              onClear={() => { setStartDate(null); setEndDate(null); }}
            />

            <OrderFilters
              selectedStatus={selectedStatus}
              onStatusChange={setSelectedStatus}
              statusCounts={statusCounts}
            />

            <SearchBar value={searchQuery} onChange={setSearchQuery} />

            <div className="text-sm text-neutral-400 font-mono">
              Showing {filteredOrders.length} order{filteredOrders.length === 1 ? '' : 's'}
            </div>

            {isLoading ? (
              <div className="space-y-4">
                <div className="hidden md:block"><LoadingSkeleton variant="table" count={6} /></div>
                <div className="md:hidden"><LoadingSkeleton variant="card" count={4} /></div>
              </div>
            ) : (
              <>
                <div className="hidden md:block transition-smooth">
                  <OrdersTable orders={filteredOrders} onStatusChange={updateOrderStatus} onOrderClick={handleOrderClick} />
                </div>
                <div className="block md:hidden transition-smooth">
                  <OrdersGrid orders={filteredOrders} onStatusChange={updateOrderStatus} onOrderClick={handleOrderClick} />
                </div>
              </>
            )}
          </div>
        </div>
      </ErrorBoundary>

      <OrderDetailsModal
        order={selectedOrder}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onStatusChange={updateOrderStatus}
      />
    </DashboardLayout>
  );
}

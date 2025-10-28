import React, { useEffect, useMemo, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import StatsCard from '@/components/ui/StatsCard';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import mockOrders from '@/data/mockOrders';
import { calculateOrderStats, formatCurrency } from '@/utils/orderStats';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import ErrorBoundary from '@/components/ui/ErrorBoundary';
import { useRouter } from 'next/router';

const IconBox: React.FC<{ path: string } & React.SVGAttributes<SVGElement>> = ({ path, className, ...props }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} {...props}>
    <path d={path} />
  </svg>
);

export default function HomePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const stats = useMemo(() => calculateOrderStats(mockOrders), []);
  const recent = useMemo(
    () => [...mockOrders].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 5),
    []
  );

  useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(t);
  }, []);

  return (
    <DashboardLayout>
      <ErrorBoundary>
        <div className="space-y-6">
          <h1 className="text-3xl font-mono uppercase text-white text-shadow-strong">Dashboard Overview</h1>

          {isLoading ? (
            <LoadingSkeleton variant="stats" count={4} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { t: 'Total Orders', v: stats.totalOrders, i: <IconBox path="M3 3h18v4H3zM3 9h18v12H3z" /> },
                { t: 'Pending Orders', v: stats.pendingOrders, i: <IconBox path="M12 6v6l4 2" /> },
                { t: 'Completed Orders', v: stats.completedOrders, i: <IconBox path="M5 13l4 4L19 7" /> },
                { t: 'Total Revenue', v: formatCurrency(stats.totalRevenue), i: <IconBox path="M12 1v22M5 6h7a5 5 0 010 10H5" /> },
              ].map((s, idx) => (
                <div key={s.t} style={{ animation: 'fadeInUp 0.5s ease-out both', animationDelay: `${idx * 150}ms` }} className="transform transition-transform hover:scale-[1.03] hover:-translate-y-1">
                  <StatsCard title={s.t} value={s.v as any} icon={s.i as any} />
                </div>
              ))}
            </div>
          )}

          {isLoading ? (
            <LoadingSkeleton variant="card" count={4} />
          ) : (
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-mono uppercase tracking-wider text-neutral-200">Recent Orders</h2>
              </div>
              <div className="mt-4 divide-y divide-neutral-700/50">
                {recent.map((o, idx) => (
                  <div
                    key={o.id}
                    onClick={() => router.push(`/orders?orderId=${encodeURIComponent(o.orderId)}`)}
                    className="py-3 flex items-center justify-between cursor-pointer transition-all hover:bg-neutral-700/20 px-2 rounded-md"
                    style={{ animation: 'fadeInUp 0.5s ease-out both', animationDelay: `${idx * 150}ms` }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="font-mono text-neutral-300">{o.orderId}</div>
                      <div className="text-neutral-300">{o.customerName}</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge status={o.status} />
                      <div className="font-mono text-amber-300">{formatCurrency(o.totalPrice)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </ErrorBoundary>
    </DashboardLayout>
  );
}

import React from 'react';
import Card from './Card';

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ');

type Trend = {
  direction: 'up' | 'down';
  percentage: number;
};

interface StatsCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: Trend;
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon, trend, className, ...props }) => {
  const trendColor = trend?.direction === 'up' ? 'text-green-500' : 'text-red-500';
  const trendArrow = trend?.direction === 'up' ? (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" className="inline-block mr-1">
      <path d="M3 12l7-7 7 7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" className="inline-block mr-1">
      <path d="M3 8l7 7 7-7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <Card
      className={cn('p-4 flex items-center gap-4', className)}
      {...props}
    >
      {icon && (
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-900 text-white shadow">
          {icon}
        </div>
      )}
      <div className="flex-1">
        <div className="text-neutral-400 text-sm font-mono uppercase tracking-wider">{title}</div>
        <div className="text-3xl md:text-4xl font-mono text-amber-300 mt-1">{value}</div>
        {trend && (
          <div className={cn('text-sm font-mono mt-1', trendColor)}>
            {trendArrow}
            {trend.percentage.toFixed(1)}%
          </div>
        )}
      </div>
    </Card>
  );
};

export default StatsCard;


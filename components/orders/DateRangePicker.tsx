import React, { useMemo, useState } from 'react';
import { Button } from '../ui/Button';
import { getQuickDateRange } from '../../utils/orderFilters';

interface DateRangePickerProps {
  startDate: Date | null;
  endDate: Date | null;
  onStartDateChange: (d: Date | null) => void;
  onEndDateChange: (d: Date | null) => void;
  onClear: () => void;
}

const CalendarIcon: React.FC<React.SVGAttributes<SVGElement>> = (props) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

export const DateRangePicker: React.FC<DateRangePickerProps> = ({ startDate, endDate, onStartDateChange, onEndDateChange, onClear }) => {
  const [touched, setTouched] = useState(false);
  const invalid = useMemo(() => {
    if (!startDate || !endDate) return false;
    return endDate.getTime() < startDate.getTime();
  }, [startDate, endDate]);

  const quick = (preset: 'today' | 'last7days' | 'last30days' | 'thisMonth') => {
    const { startDate: s, endDate: e } = getQuickDateRange(preset);
    onStartDateChange(s);
    onEndDateChange(e);
  };

  return (
    <div className="w-full">
      <div className="flex flex-col gap-3 border-2 border-dashed border-neutral-700 p-4 rounded-lg bg-neutral-800" style={{ backgroundImage: "url('https://transparenttextures.com/patterns/concrete-wall.png')" }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="flex items-center gap-2">
            <CalendarIcon className="text-neutral-400" />
            <span className="font-mono text-neutral-300 w-12">From</span>
            <input
              type="date"
              value={startDate ? new Date(startDate).toISOString().slice(0, 10) : ''}
              onChange={(e) => {
                setTouched(true);
                onStartDateChange(e.target.value ? new Date(e.target.value) : null);
              }}
              className="flex-1 bg-neutral-800 border-2 border-neutral-700 rounded-lg px-4 py-2 text-white focus:border-red-900 focus:ring-2 focus:ring-red-900 font-mono"
            />
          </label>
          <label className="flex items-center gap-2">
            <CalendarIcon className="text-neutral-400" />
            <span className="font-mono text-neutral-300 w-12">To</span>
            <input
              type="date"
              value={endDate ? new Date(endDate).toISOString().slice(0, 10) : ''}
              onChange={(e) => {
                setTouched(true);
                onEndDateChange(e.target.value ? new Date(e.target.value) : null);
              }}
              className="flex-1 bg-neutral-800 border-2 border-neutral-700 rounded-lg px-4 py-2 text-white focus:border-red-900 focus:ring-2 focus:ring-red-900 font-mono"
            />
          </label>
        </div>

        {touched && invalid && (
          <div className="text-xs text-red-500 font-mono">End date cannot be before start date.</div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" className="px-3 py-1 text-xs transform transition-transform hover:scale-105 hover:-translate-y-0.5" onClick={() => quick('today')}>Today</Button>
          <Button variant="secondary" className="px-3 py-1 text-xs transform transition-transform hover:scale-105 hover:-translate-y-0.5" onClick={() => quick('last7days')}>Last 7 Days</Button>
          <Button variant="secondary" className="px-3 py-1 text-xs transform transition-transform hover:scale-105 hover:-translate-y-0.5" onClick={() => quick('last30days')}>Last 30 Days</Button>
          <Button variant="secondary" className="px-3 py-1 text-xs transform transition-transform hover:scale-105 hover:-translate-y-0.5" onClick={() => quick('thisMonth')}>This Month</Button>
          <div className="flex-1" />
          <Button variant="outline" className="px-3 py-1 text-xs" onClick={onClear}>Clear</Button>
        </div>
      </div>
    </div>
  );
};

export default DateRangePicker;


import React, { useMemo } from 'react';

type Position = 'top' | 'bottom' | 'left' | 'right';

interface TooltipProps {
  children: React.ReactNode;
  content: React.ReactNode;
  position?: Position;
}

export const Tooltip: React.FC<TooltipProps> = ({ children, content, position = 'top' }) => {
  const posClass = useMemo(() => {
    switch (position) {
      case 'top':
        return 'bottom-full left-1/2 -translate-x-1/2 mb-2';
      case 'bottom':
        return 'top-full left-1/2 -translate-x-1/2 mt-2';
      case 'left':
        return 'right-full top-1/2 -translate-y-1/2 mr-2';
      case 'right':
        return 'left-full top-1/2 -translate-y-1/2 ml-2';
    }
  }, [position]);

  const arrowStyles = useMemo(() => {
    switch (position) {
      case 'top':
        return 'top-full left-1/2 -translate-x-1/2 border-t-neutral-800';
      case 'bottom':
        return 'bottom-full left-1/2 -translate-x-1/2 border-b-neutral-800';
      case 'left':
        return 'left-full top-1/2 -translate-y-1/2 border-l-neutral-800';
      case 'right':
        return 'right-full top-1/2 -translate-y-1/2 border-r-neutral-800';
    }
  }, [position]);

  return (
    <span className="relative inline-block group">
      {children}
      <span
        className={[
          'pointer-events-none invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-opacity duration-200 delay-200',
          'absolute z-50 bg-neutral-800 border border-neutral-600 text-white text-sm rounded-md px-3 py-2 shadow-lg font-mono',
          posClass,
        ].join(' ')}
      >
        {content}
        <span className={[
          'absolute w-0 h-0 border-8 border-transparent',
          arrowStyles,
        ].join(' ')} />
      </span>
    </span>
  );
};

export default Tooltip;


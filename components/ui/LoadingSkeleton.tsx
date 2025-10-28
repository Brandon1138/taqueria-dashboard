import React from 'react';

type Variant = 'card' | 'table' | 'stats' | 'text';

interface LoadingSkeletonProps {
  variant?: Variant;
  count?: number;
  className?: string;
}

const SkeletonBlock: React.FC<{ className?: string }> = ({ className }) => (
  <div
    className={[
      'bg-neutral-700/50 rounded-md overflow-hidden relative animate-pulse skeleton-shimmer',
      className,
    ].join(' ')}
  />
);

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({ variant = 'text', count = 1, className }) => {
  if (variant === 'card') {
    return (
      <div className={["grid grid-cols-1 sm:grid-cols-2 gap-4", className].join(' ')}>
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            style={{ backgroundImage: "url('https://transparenttextures.com/patterns/concrete-wall.png')" }}
            className="rounded-lg border-2 border-neutral-600/20 p-4"
          >
            <SkeletonBlock className="h-6 w-32" />
            <SkeletonBlock className="mt-3 h-5 w-48" />
            <SkeletonBlock className="mt-3 h-4 w-full" />
            <SkeletonBlock className="mt-2 h-4 w-2/3" />
            <div className="mt-4 flex items-center justify-between">
              <SkeletonBlock className="h-6 w-24" />
              <SkeletonBlock className="h-6 w-20" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'table') {
    return (
      <div className={[className].join(' ')}>
        <div
          style={{ backgroundImage: "url('https://transparenttextures.com/patterns/concrete-wall.png')" }}
          className="rounded-lg border-2 border-neutral-600/20 overflow-hidden"
        >
          <div className="bg-neutral-700/50 p-3">
            <SkeletonBlock className="h-4 w-1/3" />
          </div>
          <div className="divide-y divide-neutral-700/30">
            {Array.from({ length: count }).map((_, i) => (
              <div key={i} className="p-3 flex items-center gap-3">
                <SkeletonBlock className="h-4 w-24" />
                <SkeletonBlock className="h-4 w-40" />
                <SkeletonBlock className="h-4 w-56" />
                <SkeletonBlock className="h-4 w-20" />
                <SkeletonBlock className="h-6 w-20" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'stats') {
    return (
      <div className={["grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4", className].join(' ')}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="rounded-lg border-2 border-neutral-600/20 p-4" style={{ backgroundImage: "url('https://transparenttextures.com/patterns/concrete-wall.png')" }}>
            <SkeletonBlock className="h-6 w-28" />
            <SkeletonBlock className="mt-4 h-8 w-32" />
            <SkeletonBlock className="mt-2 h-4 w-16" />
          </div>
        ))}
      </div>
    );
  }

  // text
  return (
    <div className={className}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonBlock key={i} className="h-4 w-full mt-2 first:mt-0" />
      ))}
    </div>
  );
};

export default LoadingSkeleton;

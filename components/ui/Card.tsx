import React, { useState, useEffect } from 'react';

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ');

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className, hoverable = true, ...props }) => {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    setRotation((Math.random() - 0.5) * 1); // -0.5deg .. 0.5deg
  }, []);

  return (
    <div style={{ transform: `rotate(${rotation}deg)` }} className="inline-block">
      <div
        style={{ backgroundImage: "url('https://transparenttextures.com/patterns/concrete-wall.png')" }}
        className={cn(
          'relative rounded-lg bg-neutral-800 text-white shadow-paper border-2 border-neutral-600/20',
          'transition-all duration-200 ease-out',
          hoverable && 'hover:-translate-y-1 hover:shadow-paper-lg',
          'before:content-["""] before:absolute before:inset-0 before:rounded-lg before:shadow-[inset_0_0_0_2px_rgba(255,255,255,0.08)]',
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </div>
  );
};

export default Card;


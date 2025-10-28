import React from 'react';

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ');

type ButtonVariant = 'primary' | 'secondary' | 'outline';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const base =
  'inline-flex items-center justify-center select-none font-mono uppercase tracking-wide rounded-md border transition-transform duration-150 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-900 disabled:opacity-50 disabled:cursor-not-allowed';

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-red-900 text-white border-red-800 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-lg shadow-[0_6px_12px_rgba(0,0,0,0.30)] active:translate-y-0.5 active:scale-95',
  secondary:
    'bg-neutral-700 text-white border-neutral-600 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-lg shadow-[0_6px_12px_rgba(0,0,0,0.30)] active:translate-y-0.5 active:scale-95',
  outline:
    'bg-transparent text-white border-neutral-500 hover:bg-neutral-700/30 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-lg shadow-[0_6px_12px_rgba(0,0,0,0.30)] active:translate-y-0.5 active:scale-95',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', children, ...props }, ref) => {
    return (
      <button ref={ref} className={cn(base, variants[variant], 'px-4 py-2', className)} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;

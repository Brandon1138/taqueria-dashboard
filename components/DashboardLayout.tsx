import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Image from 'next/image';

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ');

interface LayoutProps {
  children: React.ReactNode;
}

const NavLink: React.FC<{ href: string; label: string; icon?: React.ReactNode; active?: boolean } & React.AnchorHTMLAttributes<HTMLAnchorElement>> = ({ href, label, icon, active, className, ...props }) => {
  return (
    <Link
      href={href}
      className={cn(
        'flex items-center gap-3 px-3 py-2 rounded-md text-neutral-200 hover:bg-neutral-700/40 hover:text-white transition-colors',
        'font-mono uppercase tracking-wide',
        active && 'bg-neutral-700/50 text-white border-l-2 border-red-900',
        className,
      )}
      aria-current={active ? 'page' : undefined}
      {...props}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
};

const DashboardLayout: React.FC<LayoutProps> = ({ children }) => {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  return (
    <div className="min-h-screen bg-neutral-900 text-white" style={{ backgroundImage: "url('https://transparenttextures.com/patterns/concrete-wall.png')" }}>
      <div className="flex">
        {/* Sidebar */}
        <aside
          className={cn(
            'fixed z-30 h-full w-64 bg-neutral-900/90 border-r border-neutral-700/50 backdrop-blur-sm',
            'transition-transform duration-200 ease-out',
            open ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
          )}
        >
          <div className="p-4 border-b border-neutral-700/50 flex flex-col items-center">
            <Image src="/taqueria_logo.svg" alt="Taqueria" width={162} height={36} priority />
            <div className="text-xs text-neutral-400 font-mono mt-2">Order Dashboard</div>
          </div>
          <nav className="p-3 space-y-1">
            <NavLink href="/" label="Dashboard" active={router.pathname === '/'} icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-red-900">
                <path d="M3 13h8V3H3v10zM13 21h8v-8h-8v8z" />
                <path d="M3 21h8v-6H3v6zM13 11h8V3h-8v8z" />
              </svg>
            } />
            <NavLink href="/orders" label="Orders" active={router.pathname === '/orders'} icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-red-900">
                <path d="M8 6h13M8 12h13M8 18h13" />
                <path d="M3 6h.01M3 12h.01M3 18h.01" />
              </svg>
            } />
          </nav>
        </aside>

        {/* Content area */}
        <div className="flex-1 md:pl-64 w-full">
          {/* Header */}
          <header className="sticky top-0 z-20 backdrop-blur-sm bg-neutral-900/70 border-b border-neutral-700/50">
            <div className="flex items-center justify-between px-4 py-3">
              <button
                className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-md bg-neutral-800 border border-neutral-700 text-white"
                onClick={() => setOpen((v) => !v)}
                aria-label="Toggle navigation"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 6h18M3 12h18M3 18h18" />
                </svg>
              </button>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-red-900 flex items-center justify-center font-mono">T</div>
                <div className="font-mono uppercase tracking-wide">Taqueria Dashboard</div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-sm text-neutral-400 font-mono">Admin</div>
                <div className="h-8 w-8 rounded-full bg-neutral-700" />
              </div>
            </div>
          </header>

          <main className="p-4 md:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;

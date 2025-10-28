export function toDate(d: Date | string): Date {
  return d instanceof Date ? d : new Date(d);
}

export function isToday(date: Date | string): boolean {
  const d = toDate(date);
  const now = new Date();
  return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
}

export function isYesterday(date: Date | string): boolean {
  const d = toDate(date);
  const y = new Date();
  y.setDate(y.getDate() - 1);
  return d.getFullYear() === y.getFullYear() && d.getMonth() === y.getMonth() && d.getDate() === y.getDate();
}

export function formatTimeOnly(date: Date | string): string {
  const d = toDate(date);
  return new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
}

export function formatDateOnly(date: Date | string): string {
  const d = toDate(date);
  return new Intl.DateTimeFormat(undefined, { day: '2-digit', month: 'short', year: 'numeric' }).format(d);
}

export function formatDateRange(startDate: Date | null, endDate: Date | null): string {
  if (!startDate && !endDate) return '';
  if (startDate && !endDate) return `${formatDateOnly(startDate)} - Present`;
  if (!startDate && endDate) return `Until ${formatDateOnly(endDate)}`;
  const s = startDate as Date;
  const e = endDate as Date;
  const sameYear = s.getFullYear() === e.getFullYear();
  const sameMonth = sameYear && s.getMonth() === e.getMonth();
  const sFmt = new Intl.DateTimeFormat(undefined, { month: 'short', day: '2-digit', year: sameYear ? undefined : 'numeric' }).format(s);
  const eFmt = new Intl.DateTimeFormat(undefined, { month: 'short', day: '2-digit', year: 'numeric' }).format(e);
  if (sameMonth) {
    return `${s.toLocaleString(undefined, { month: 'short' })} ${s.getDate()} - ${e.getDate()}, ${e.getFullYear()}`;
  }
  return `${sFmt} - ${eFmt}`;
}

export function formatRelativeTime(date: Date | string): string {
  const target = toDate(date);
  const now = new Date();
  const diffMs = now.getTime() - target.getTime();

  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diffMs < minute) return 'Just now';
  if (diffMs < hour) {
    const mins = Math.floor(diffMs / minute);
    return `${mins} minute${mins === 1 ? '' : 's'} ago`;
  }
  if (isToday(target)) return `${formatTimeOnly(target)} today`;
  if (isYesterday(target)) return `${formatTimeOnly(target)} yesterday`;
  if (diffMs < 7 * day) {
    const days = Math.floor(diffMs / day);
    return `${days} days ago`;
  }
  return formatAbsoluteDate(target);
}

export function formatAbsoluteDate(date: Date | string): string {
  const d = toDate(date);
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(d);
}

export function formatTime(date: Date | string): string {
  const d = toDate(date);
  return new Intl.DateTimeFormat(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(d);
}

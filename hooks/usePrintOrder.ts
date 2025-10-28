import { useState, useCallback, useEffect } from 'react';
import type { Order } from '../types/order';

export function usePrintOrder(order: Order | null) {
  const [isPrinting, setIsPrinting] = useState(false);

  useEffect(() => {
    const onBefore = () => setIsPrinting(true);
    const onAfter = () => setIsPrinting(false);
    if (typeof window !== 'undefined') {
      window.addEventListener('beforeprint', onBefore);
      window.addEventListener('afterprint', onAfter);
    }
    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('beforeprint', onBefore);
        window.removeEventListener('afterprint', onAfter);
      }
    };
  }, []);

  const printOrder = useCallback(async () => {
    if (!order) return;
    setIsPrinting(true);
    await new Promise((r) => setTimeout(r, 100));
    if (typeof window !== 'undefined') {
      window.print();
    }
    setTimeout(() => setIsPrinting(false), 1000);
  }, [order]);

  return { printOrder, isPrinting } as const;
}

export default usePrintOrder;


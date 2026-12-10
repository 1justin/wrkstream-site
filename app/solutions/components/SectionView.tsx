'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { track } from '@vercel/analytics';

/**
 * Wraps a section and records one "Section viewed" event the first time
 * at least a quarter of it is on screen, to measure engagement with key visuals.
 */
export default function SectionView({ name, children, ...rest }: { name: string; children: ReactNode } & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        track('Section viewed', { section: name, page: window.location.pathname });
        io.disconnect();
      }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [name]);
  return <section ref={ref} {...rest}>{children}</section>;
}

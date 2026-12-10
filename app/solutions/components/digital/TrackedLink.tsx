'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { track } from '@vercel/analytics';

/** An internal link that records an analytics event when clicked. */
export default function TrackedLink({ href, event, props, className, children }: {
  href: string; event: string; props?: Record<string, string>; className?: string; children: ReactNode;
}) {
  return (
    <Link href={href} className={className} onClick={() => track(event, props)}>
      {children}
    </Link>
  );
}

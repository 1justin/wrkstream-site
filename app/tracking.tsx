'use client';

import { useEffect } from 'react';
import { track } from '@vercel/analytics';
import { Analytics } from '@vercel/analytics/next';

// One listener for the whole site, so new booking links are counted without
// any extra wiring.
export default function Tracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a[href*="tidycal.com"]');
      if (!link) return;
      // data-cta names the placement (e.g. "agency-hero") so conversions can
      // be compared across CTAs on the same page.
      const cta = link.getAttribute('data-cta');
      track('Book a call', { page: window.location.pathname, ...(cta && { cta }) });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return <Analytics />;
}

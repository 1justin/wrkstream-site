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
      // Carry campaign UTM parameters through to the booking page, so a
      // booking can be traced back to the outreach that produced it.
      const utm = [...new URLSearchParams(window.location.search)].filter(([k]) => k.startsWith('utm_'));
      if (utm.length && link instanceof HTMLAnchorElement) {
        const url = new URL(link.href);
        for (const [k, v] of utm) if (!url.searchParams.has(k)) url.searchParams.set(k, v);
        link.href = url.toString();
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return <Analytics />;
}

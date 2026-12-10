'use client';

import { useEffect } from 'react';
import { track } from '@vercel/analytics';

/** Records one confirmed booking per visit to a thank-you page. */
export default function BookedTracker({ audience }: { audience: string }) {
  useEffect(() => {
    const key = `booked-${audience}`;
    // A refresh of the same tab should not count as a second booking.
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
    track('Booking confirmed', { audience });
  }, [audience]);
  return null;
}

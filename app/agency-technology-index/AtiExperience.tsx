'use client';

import { useEffect, useRef } from 'react';
import { track } from '@vercel/analytics';
import { mountAti } from './engine';
import { shell } from './shell';

/** React owns the boundary; the reviewed DOM engine owns its descendants. */
export default function AtiExperience({ preview }: { preview: boolean }) {
  const boundary = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!boundary.current) return;
    return mountAti(boundary.current, { preview, track });
  }, [preview]);

  // Only trusted repository markup goes here. All user values are escaped by the engine.
  return (
    <div
      className="ati-root"
      ref={boundary}
      dangerouslySetInnerHTML={{ __html: shell }}
    />
  );
}

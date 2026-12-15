'use client';

import { memo, useLayoutEffect, useRef } from 'react';
import { track } from '@vercel/analytics';
import { mountAti } from './engine';
import { shell } from './shell';

// Keep this object stable: React must not reset the engine-owned DOM when a
// parent route completes a streamed navigation or changes unrelated state.
const STATIC_MARKUP = { __html: shell };

/** React owns the boundary; the reviewed DOM engine owns its descendants. */
function AtiExperience({ preview }: { preview: boolean }) {
  const boundary = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!boundary.current) return;
    return mountAti(boundary.current, { preview, track });
  }, [preview]);

  // Only trusted repository markup goes here. All user values are escaped by the engine.
  return <div className="ati-root" ref={boundary} dangerouslySetInnerHTML={STATIC_MARKUP} />;
}

export default memo(AtiExperience);

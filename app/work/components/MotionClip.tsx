'use client';

import { useEffect, useRef, useState } from 'react';
import c from '../case.module.css';

/**
 * A short, silent motion asset. Plays (muted, looping) only while on screen
 * and only if the visitor hasn't asked for reduced motion. Always has a
 * visible pause/play control, since it moves for more than five seconds.
 */
export default function MotionClip({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { userPaused.current = true; return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) { userPaused.current = false; v.play().catch(() => {}); }
    else { userPaused.current = true; v.pause(); }
  };

  return (
    <div className={c.clip}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" className={c.clipBtn} onClick={toggle} aria-label={playing ? `Pause: ${label}` : `Play: ${label}`}>
        {playing ? '❚❚' : '▶'}
      </button>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import h from './home.module.css';

const words = ['better', 'resilient', 'smarter', 'ambitious'];

export default function RotatingHeadline() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: number | undefined;

    const syncRotation = () => {
      window.clearInterval(timer);
      if (preference.matches) return;
      timer = window.setInterval(() => {
        if (!document.hidden) setIndex(current => (current + 1) % words.length);
      }, 2000);
    };

    syncRotation();
    preference.addEventListener('change', syncRotation);
    return () => {
      window.clearInterval(timer);
      preference.removeEventListener('change', syncRotation);
    };
  }, [paused]);

  return (
    <div className={h.headlineBlock}>
      {/* Keep a stable heading for assistive technology as the words change. */}
      <h1 id="home-title" aria-label="We build better businesses.">
        <span className={h.headlineLine} aria-hidden="true">
          <span>We build</span>
          <span className={h.wordSlot}>
            {words.map((word, i) => (
              <span className={h.rotatingWord} key={word} data-active={i === index}>{word}</span>
            ))}
          </span>
        </span>
        <em aria-hidden="true">businesses.</em>
      </h1>
      <button className={h.wordControl} type="button" onClick={() => setPaused(value => !value)}>
        {paused ? 'Resume words' : 'Pause words'}
      </button>
    </div>
  );
}

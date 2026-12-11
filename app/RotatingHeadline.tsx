'use client';

import { useEffect, useState } from 'react';
import h from './home.module.css';

const WORDS = ['ambitious', 'smarter', 'resilient', 'better'];

export default function RotatingHeadline() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setReducedMotion(preference.matches);
    syncPreference();
    preference.addEventListener('change', syncPreference);
    return () => preference.removeEventListener('change', syncPreference);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex(current => (current + 1) % WORDS.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  return <div className={h.headlineBlock}>
    {/* A stable accessible name avoids announcing a new heading every two seconds. */}
    <h1 className={h.headline} aria-label="We build better businesses.">
      <span className={h.headlineLine} aria-hidden="true"><span>We build</span><span className={h.wordSlot}>{WORDS.map((word, i) => <span key={word} className={h.rotatingWord} data-active={i === index}>{word}</span>)}</span></span>
      <em className={h.headlineBusiness} aria-hidden="true">businesses.</em>
    </h1>
    <button type="button" className={h.wordControl} onClick={() => setPaused(value => !value)} aria-pressed={paused} hidden={reducedMotion}>
      <span aria-hidden="true">{paused ? '▷' : 'Ⅱ'}</span> {paused ? 'Resume words' : 'Pause words'}
    </button>
  </div>;
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import d from '../../digital.module.css';

// Signature comparison: a before/after wipe between a forgettable site and a
// distinctive, connected one, with the six shifts lighting up as the "after"
// is revealed. Both mock sites are illustrative HTML, not anyone's real site.
// Everything stays readable without the animation: rows are plain text,
// the slider is a native range input, and reduced motion skips the sweep.

export const SHIFTS: [string, string][] = [
  ['Generic website', 'Compelling digital experience'],
  ['Inconsistent messaging', 'Cohesive positioning'],
  ['Underutilized photography', 'Cinematic creative assets'],
  ['Disconnected business tools', 'Integrated business systems'],
  ['Limited performance visibility', 'Measurable performance'],
  ['Manual customer journeys', 'Seamless customer experiences'],
];

export default function Transformation() {
  // pos = how much of the stage still shows "before" (100 = all before).
  const [pos, setPos] = useState(100);
  const stage = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    if (reduce) { raf = requestAnimationFrame(() => setPos(4)); return () => cancelAnimationFrame(raf); }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const from = 100, to = 4, ms = 2400;
      const step = (t: number) => {
        if (touched.current) return;
        const k = Math.min(1, (t - start) / ms);
        const ease = 1 - Math.pow(1 - k, 3);
        setPos(from + (to - from) * ease);
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.45 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const set = (v: number, how: string) => {
    if (!touched.current) track('Transformation explored', { how });
    touched.current = true;
    setPos(v);
  };
  const after = 100 - pos;
  const lit = (i: number) => after >= ((i + 1) / (SHIFTS.length + 1)) * 100;

  return (
    <div className={d.tf}>
      <div className={d.tfStage} ref={stage}>
        <div className={d.tfBefore} aria-hidden="true">
          <div className={d.mockBar}><i /><i /><i /><span>yourbusiness.com</span></div>
          <div className={d.bNav}><b>LOGO</b><span>Home</span><span>About</span><span>Services</span><span>Contact</span></div>
          <div className={d.bHero}>
            <div className={d.bImg}>IMAGE</div>
            <div>
              <strong>Welcome to Our Website</strong>
              <p>We are a full-service company committed to excellence and quality in everything we do.</p>
              <span className={d.bBtn}>Click Here</span>
            </div>
          </div>
          <div className={d.bCols}><span>Service 1</span><span>Service 2</span><span>Service 3</span></div>
          <div className={d.bFoot}>© 2019 · Contact us: info@…</div>
        </div>

        <div className={d.tfAfter} style={{ clipPath: `inset(0 0 0 ${pos}%)` }} aria-hidden="true">
          <div className={`${d.mockBar} ${d.mockBarDark}`}><i /><i /><i /><span>yourbusiness.com</span></div>
          <div className={d.aScene}>
            <div className={d.aNav}><b>Your<em>business</em></b><span>Experience</span><span>Story</span><span>Visit</span><span className={d.aNavCta}>Book a visit</span></div>
            <div className={d.aCopy}>
              <small>Your story · told well</small>
              <strong>Made for the people who notice.</strong>
              <span className={d.aBtn}>Plan your visit →</span>
            </div>
            <span className={d.aPlay}>▶ Cinematic motion</span>
            <div className={d.aChips}>
              <span><i className={d.dotGreen} />Booking · synced</span>
              <span><i className={d.dotBlue} />New inquiry → CRM</span>
              <span><i className={d.dotGreen} />Search · indexed</span>
            </div>
            <div className={d.aSpark}><span>Performance</span><svg viewBox="0 0 120 34" aria-hidden="true"><polyline points="0,30 18,27 36,28 54,20 72,21 90,12 108,9 120,4" /></svg></div>
          </div>
        </div>

        <div className={d.tfHandle} style={{ left: `${pos}%` }} aria-hidden="true"><span>⟷</span></div>
        <span className={d.tfTagL} style={{ opacity: pos < 30 ? 0 : 1 }} aria-hidden="true">Functional but forgettable</span>
        <span className={d.tfTagR} style={{ opacity: pos > 70 ? 0 : 1 }} aria-hidden="true">Distinctive and connected</span>
        <label className={d.srOnlyLabel} htmlFor="tf-range">Compare the two versions. Lower values reveal more of the distinctive, connected version.</label>
        <input
          id="tf-range"
          className={d.tfRange}
          type="range"
          min={0}
          max={100}
          step={1}
          value={Math.round(pos)}
          onChange={(e) => set(Number(e.target.value), 'drag')}
          aria-valuetext={`${Math.round(100 - pos)}% distinctive and connected`}
        />
        <span className={d.tfIllustrative}>Illustrative</span>
      </div>

      <div className={d.tfSide}>
        <div className={d.tfToggle} role="group" aria-label="Show a version">
          <button type="button" aria-pressed={pos > 90} onClick={() => set(100, 'before')}>Today</button>
          <button type="button" aria-pressed={pos < 10} onClick={() => set(0, 'after')}>What’s possible</button>
        </div>
        <table className={d.tfRows}>
          <caption className={d.srOnlyLabel}>From functional but forgettable to distinctive and connected</caption>
          <thead>
            <tr><th scope="col">Functional but forgettable</th><th scope="col"><span className={d.srOnlyLabel}>becomes</span></th><th scope="col">Distinctive and connected</th></tr>
          </thead>
          <tbody>
            {SHIFTS.map(([b, a], i) => (
              <tr key={b} className={lit(i) ? d.tfLit : undefined}>
                <td>{b}</td>
                <td aria-hidden="true">→</td>
                <th scope="row">{a}</th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

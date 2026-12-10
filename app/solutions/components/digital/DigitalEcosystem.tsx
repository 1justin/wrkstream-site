'use client';

import { useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import d from '../../digital.module.css';

// "One brand, an entire digital ecosystem." The brand sits at the center;
// each surrounding node is a real button that reveals what that part of the
// ecosystem is for. Lines and pulses are decoration (aria-hidden). Reusable:
// pass your own center and nodes (also suits a Remotion scene or a slide).

export type EcoNode = { id: string; label: string; purpose: string; how: string };

export const DIGITAL_NODES: EcoNode[] = [
  { id: 'web', label: 'Website + digital experiences', purpose: 'Where people decide whether to trust you.', how: 'Positioning, design and development that make the first impression count and lead to a clear next step.' },
  { id: 'social', label: 'Social media brand assets', purpose: 'A consistent look everywhere you show up.', how: 'Templates, graphics and profile assets in your visual language, ready for your team to use.' },
  { id: 'video', label: 'Video + creative content', purpose: 'Stories that make people stop and watch.', how: 'Promotional video, motion graphics and AI-enhanced imagery made from your real business.' },
  { id: 'search', label: 'Google + Bing search', purpose: 'Being found when people are looking.', how: 'Technical SEO, indexing, business listings and content that search engines can understand.' },
  { id: 'ai', label: 'AI-powered discovery', purpose: 'Being understood by AI assistants.', how: 'Clear, structured, factual content that AI answer engines can read and reference accurately.' },
  { id: 'crm', label: 'CRM + customer workflows', purpose: 'No inquiry falls through the cracks.', how: 'Forms, booking and lead capture connected to your CRM, with follow-up automated where it helps.' },
  { id: 'analytics', label: 'Analytics + performance intelligence', purpose: 'Knowing what’s working.', how: 'Measurement that shows how people find you and what they do, summarized in plain language.' },
  { id: 'campaign', label: 'Campaign infrastructure', purpose: 'Ready when it’s time to grow.', how: 'Landing pages, tracking and assets so campaigns can launch quickly and be measured properly.' },
];

export default function DigitalEcosystem({ center = ['Your', 'brand'], nodes = DIGITAL_NODES }: { center?: [string, string]; nodes?: EcoNode[] }) {
  const [active, setActive] = useState(0);
  const touched = useRef(false);
  const wrap = useRef<HTMLDivElement>(null);

  // Gently cycle through the nodes while on screen, until someone interacts.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting && !touched.current) {
        timer = setInterval(() => { if (!touched.current) setActive((a) => (a + 1) % nodes.length); }, 3200);
      }
    }, { threshold: 0.3 });
    if (wrap.current) io.observe(wrap.current);
    return () => { io.disconnect(); clearInterval(timer); };
  }, [nodes.length]);

  const pick = (i: number) => {
    if (!touched.current) track('Ecosystem explored', { node: nodes[i].id });
    touched.current = true;
    setActive(i);
  };

  // Positions on an ellipse, starting at the top and going clockwise.
  const pts = nodes.map((_, i) => {
    const a = (-90 + (360 / nodes.length) * i) * (Math.PI / 180);
    return { x: 50 + 40 * Math.cos(a), y: 50 + 39 * Math.sin(a) };
  });
  const n = nodes[active];

  return (
    <div className={d.eco} ref={wrap}>
      <div className={d.ecoMap}>
        <svg className={d.ecoLines} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <ellipse cx="50" cy="50" rx="40" ry="39" className={d.ecoRing} />
          {pts.map((p, i) => (
            <line key={nodes[i].id} x1="50" y1="50" x2={p.x} y2={p.y} className={i === active ? d.ecoLineOn : d.ecoLine} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <div className={d.ecoCenter}><span>{center[0]}</span><strong>{center[1]}</strong></div>
        {nodes.map((node, i) => (
          <button
            key={node.id}
            type="button"
            className={`${d.ecoNode} ${i === active ? d.ecoNodeOn : ''}`}
            style={{ left: `${pts[i].x}%`, top: `${pts[i].y}%` }}
            aria-pressed={i === active}
            aria-controls="eco-detail"
            onClick={() => pick(i)}
            onFocus={() => { touched.current = true; }}
          >
            <span className={d.ecoNum}>{String(i + 1).padStart(2, '0')}</span>
            {node.label}
          </button>
        ))}
      </div>
      <div className={d.ecoDetail} id="eco-detail" aria-live="polite">
        <span className={d.ecoNum}>{String(active + 1).padStart(2, '0')} / {String(nodes.length).padStart(2, '0')}</span>
        <h3>{n.label}</h3>
        <p className={d.ecoPurpose}>{n.purpose}</p>
        <p>{n.how}</p>
      </div>
    </div>
  );
}

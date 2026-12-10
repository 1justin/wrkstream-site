import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadGeist } from '@remotion/google-fonts/Geist';
import { loadFont as loadGeistMono } from '@remotion/google-fonts/GeistMono';

const { fontFamily: SANS } = loadGeist();
const { fontFamily: MONO } = loadGeistMono();
const SERIF = 'Georgia, serif';

export const FPS = 30;

// Brand tokens, matching the website.
const INK = '#101114';
const BLUE = '#326bff';
const RED = '#f04455';
const GREEN = '#32c896';
const MUTED = '#5b6270';
const LINE = '#dfe3ea';

/*
 * One scene per line of the script. `at` is the second in voiceover.mp3
 * where that line begins (just before the voice starts), cut on the pauses
 * in the Derek recording. To re-time for a new recording, list its pauses:
 *   ffmpeg -i public/voiceover.mp3 -af silencedetect=noise=-38dB:d=0.35 -f null -
 * and set each `at` to that line's silence_end minus ~0.15s.
 */
const SCENES: { at: number; C: () => ReactNode }[] = [
  { at: 0, C: Problem },
  { at: 9.46, C: Enter },
  { at: 11.62, C: Triangulate },
  { at: 24.53, C: NotStop },
  { at: 26.01, C: Capabilities },
  { at: 39.26, C: Funnel },
  { at: 44.45, C: NoNewSystem },
  { at: 48.31, C: HandOff },
  { at: 53.59, C: Team },
  { at: 58.83, C: Programs },
  { at: 64.05, C: EndCard },
];

/**
 * The video opens on the cover for this many frames before the voice starts,
 * so any player that shows the first frame (phones, chat previews, file
 * browsers) shows a real thumbnail instead of blank paper.
 */
export const INTRO = FPS;

export const AgencyExplainer = ({ audioSeconds }: { audioSeconds: number }) => {
  const frame = useCurrentFrame();
  const coverOut = interpolate(frame, [INTRO - 2, INTRO + 8], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ background: '#fff', fontFamily: SANS, color: INK }}>
      <Paper />
      {coverOut > 0 && <AbsoluteFill style={{ opacity: coverOut }}><CoverContent /></AbsoluteFill>}
      <Sequence from={INTRO}>
        <Scenes audioSeconds={audioSeconds} />
      </Sequence>
      <Chrome />
    </AbsoluteFill>
  );
};

/** Static thumbnail: the site poster and the video's first frame. */
export const Cover = () => (
  <AbsoluteFill style={{ background: '#fff', fontFamily: SANS, color: INK }}>
    <Paper />
    <CoverContent />
    <Chrome />
  </AbsoluteFill>
);

function CoverContent() {
  return (
    <AbsoluteFill style={{ padding: '150px 160px 130px', justifyContent: 'center' }}>
      <Kicker n="▶">Watch · 1 minute</Kicker>
      <H size={128}>Grow your agency.<br /><Em>No new software.</Em></H>
      <div style={{ marginTop: 56, fontSize: 40, fontWeight: 500, color: MUTED, letterSpacing: -0.8, maxWidth: 1050 }}>
        Your outsourced growth and technology team, without the overhead of building one.
      </div>
      <div style={{ position: 'absolute', right: 230, top: '50%', transform: 'translateY(-50%)', width: 260, height: 260, borderRadius: '50%', background: BLUE, display: 'grid', placeItems: 'center', boxShadow: `0 0 0 26px ${BLUE}22, 0 40px 90px rgba(50,107,255,0.35)` }}>
        <div style={{ width: 0, height: 0, marginLeft: 22, borderTop: '54px solid transparent', borderBottom: '54px solid transparent', borderLeft: `88px solid #fff` }} />
      </div>
    </AbsoluteFill>
  );
}

function Scenes({ audioSeconds }: { audioSeconds: number }) {
  const end = Math.round((audioSeconds + 1.5) * FPS);
  return (
    <>
      <Audio src={staticFile('voiceover.mp3')} />
      {SCENES.map(({ at, C }, i) => {
        const start = Math.round(at * FPS);
        const next = SCENES[i + 1];
        const len = (next ? Math.round(next.at * FPS) : end) - start;
        return (
          <Sequence key={i} from={start} durationInFrames={len}>
            <SceneFrame len={len}><C /></SceneFrame>
          </Sequence>
        );
      })}
    </>
  );
}

/* ---------- shared pieces ---------- */

function Paper() {
  const frame = useCurrentFrame();
  const drift = (frame * 0.15) % 40;
  const grid = (size: number, alpha: string, w: number) =>
    `linear-gradient(${BLUE}${alpha} ${w}px, transparent ${w}px) 0 ${drift}px / ${size}px ${size}px, linear-gradient(90deg, ${BLUE}${alpha} ${w}px, transparent ${w}px) ${drift}px 0 / ${size}px ${size}px`;
  return <AbsoluteFill style={{ background: `${grid(200, '2e', 2)}, ${grid(40, '18', 2)}, #fbfcff` }} />;
}

/** Corner labels like a technical drawing. */
function Chrome() {
  const label: CSSProperties = { position: 'absolute', fontFamily: MONO, fontSize: 18, letterSpacing: 3, textTransform: 'uppercase', color: MUTED };
  return (
    <AbsoluteFill>
      <div style={{ ...label, top: 48, left: 64 }}><b style={{ color: BLUE }}>WRK</b><b style={{ color: INK }}>STREAM</b></div>
      <div style={{ ...label, top: 48, right: 64 }}>Insurance agency growth</div>
      <div style={{ ...label, bottom: 44, left: 64 }}>wrkstream.com/agencies</div>
    </AbsoluteFill>
  );
}

function SceneFrame({ len, children }: { len: number; children: ReactNode }) {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 8, len - 8, len], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const y = interpolate(frame, [0, 12], [18, 0], { extrapolateRight: 'clamp' });
  return <AbsoluteFill style={{ opacity, transform: `translateY(${y}px)`, padding: '150px 160px 130px' }}>{children}</AbsoluteFill>;
}

function useIn(delay = 0) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping: 18, mass: 0.7 } });
}

function Rise({ delay = 0, children, style }: { delay?: number; children: ReactNode; style?: CSSProperties }) {
  const p = useIn(delay);
  return <div style={{ opacity: p, transform: `translateY(${(1 - p) * 30}px)`, ...style }}>{children}</div>;
}

const Kicker = ({ n, children }: { n: string; children: ReactNode }) => (
  <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: 4, textTransform: 'uppercase', color: MUTED, marginBottom: 34 }}>
    <span style={{ color: BLUE }}>{n}</span> / {children}
  </div>
);

const H = ({ children, size = 104 }: { children: ReactNode; size?: number }) => (
  <h1 style={{ margin: 0, fontSize: size, lineHeight: 1.02, letterSpacing: -size * 0.045, fontWeight: 760 }}>{children}</h1>
);
const Em = ({ children, color = BLUE }: { children: ReactNode; color?: string }) => (
  <em style={{ fontFamily: SERIF, fontWeight: 400, fontStyle: 'italic', color, letterSpacing: -2 }}>{children}</em>
);

const Card = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => (
  <div style={{ background: '#fff', border: `2px solid ${LINE}`, borderRadius: 10, padding: '28px 32px', boxShadow: '0 20px 50px rgba(19,33,57,0.08)', ...style }}>{children}</div>
);

/* ---------- scenes ---------- */

function Problem() {
  const frame = useCurrentFrame();
  const items = ['Buying another piece of software', 'Chasing the same leads as competitors', 'More time managing technology'];
  return (
    <div>
      <Kicker n="01">The problem</Kicker>
      <Rise><H size={88}>Growing your agency <Em>shouldn’t mean…</Em></H></Rise>
      <div style={{ marginTop: 70, display: 'grid', gap: 22 }}>
        {items.map((t, i) => {
          const d = 40 + i * 70;
          const strike = interpolate(frame, [d + 30, d + 48], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <Rise key={t} delay={d}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 28, fontSize: 48, fontWeight: 600, color: strike > 99 ? MUTED : INK }}>
                <span style={{ fontFamily: MONO, fontSize: 22, color: RED }}>✕</span>
                <span style={{ position: 'relative' }}>
                  {t}
                  <span style={{ position: 'absolute', left: 0, top: '55%', height: 5, width: `${strike}%`, background: RED, borderRadius: 3 }} />
                </span>
              </div>
            </Rise>
          );
        })}
      </div>
    </div>
  );
}

function Enter() {
  const p = useIn(4);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ fontFamily: MONO, fontSize: 26, letterSpacing: 5, color: MUTED, textTransform: 'uppercase', opacity: p, marginBottom: 30 }}>That’s where</div>
      <div style={{ fontSize: 200, fontWeight: 800, letterSpacing: -10, transform: `scale(${0.9 + p * 0.1})`, opacity: p }}>
        <span style={{ color: BLUE }}>WRK</span>STREAM
      </div>
      <div style={{ height: 6, background: BLUE, width: 900 * p, marginTop: 30, borderRadius: 3 }} />
      <div style={{ fontFamily: MONO, fontSize: 26, letterSpacing: 5, color: MUTED, textTransform: 'uppercase', opacity: p, marginTop: 30 }}>comes in</div>
    </AbsoluteFill>
  );
}

function Triangulate() {
  const frame = useCurrentFrame();
  const circles = [
    { label: 'Your book of business', color: BLUE, x: 330, y: 300, d: 10 },
    { label: 'Carrier appetite', color: GREEN, x: 570, y: 300, d: 45 },
    { label: 'Market research', color: RED, x: 450, y: 500, d: 80 },
  ];
  const center = useIn(130);
  const outs = ['New business', 'Cross-sell opportunities', 'Specific to your agency'];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '900px 1fr', gap: 60, height: '100%', alignItems: 'center' }}>
      <svg viewBox="0 0 900 760" style={{ width: 900 }}>
        {circles.map((c) => {
          const p = spring({ frame: frame - c.d, fps: FPS, config: { damping: 16 } });
          return (
            <g key={c.label} opacity={p}>
              <circle cx={c.x} cy={c.y} r={190 * p} fill={c.color} fillOpacity={0.12} stroke={c.color} strokeWidth={4} />
              <text x={c.x + (c.x < 450 ? -60 : c.x > 450 ? 60 : 0)} y={c.y + (c.y > 400 ? 120 : -100)} textAnchor="middle" fontFamily={MONO} fontSize={22} letterSpacing={2} fill={INK}>{c.label.toUpperCase()}</text>
            </g>
          );
        })}
        <g opacity={center} transform={`translate(450 370) scale(${0.6 + center * 0.4})`}>
          <circle r={96} fill={INK} />
          <text y={8} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={25} fill="#fff">Opportunity</text>
        </g>
      </svg>
      <div>
        <Kicker n="02">Intelligence</Kicker>
        <Rise delay={10}><H size={72}>Three sources. <Em>One clear opportunity.</Em></H></Rise>
        <div style={{ marginTop: 50, display: 'grid', gap: 16 }}>
          {outs.map((o, i) => (
            <Rise key={o} delay={150 + i * 25}>
              <Card style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 34, fontWeight: 650 }}>
                <span style={{ width: 14, height: 14, borderRadius: 7, background: GREEN }} />{o}
              </Card>
            </Rise>
          ))}
        </div>
      </div>
    </div>
  );
}

function NotStop() {
  const frame = useCurrentFrame();
  const line = interpolate(frame, [10, 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 160 }}>
      <Rise><H size={150}>But we don’t <Em>stop there.</Em></H></Rise>
      <div style={{ marginTop: 60, height: 6, width: `${line * 80}%`, background: `linear-gradient(90deg, ${BLUE}, ${GREEN})`, borderRadius: 3 }} />
    </AbsoluteFill>
  );
}

function Capabilities() {
  const items = ['Modern website', 'Better digital visibility', 'Exclusive prospect lists', 'Smarter integrations', 'Workflow automation', 'AI enablement'];
  const shot = useIn(0);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 70, height: '100%', alignItems: 'center' }}>
      <div style={{ opacity: shot, transform: `translateX(${(1 - shot) * -60}px) rotate(-1.5deg)` }}>
        <div style={{ borderRadius: 14, overflow: 'hidden', border: `2px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,33,57,0.22)', background: '#fff' }}>
          <div style={{ height: 42, background: INK, display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px' }}>
            {[RED, '#ffd76a', GREEN].map((c) => <span key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c }} />)}
            <span style={{ marginLeft: 18, fontFamily: MONO, fontSize: 16, color: '#aeb4be' }}>Built for an independent agency</span>
          </div>
          <Img src={staticFile('sertler-website.jpg')} style={{ width: '100%', display: 'block' }} />
        </div>
        <div style={{ fontFamily: MONO, fontSize: 18, letterSpacing: 3, color: MUTED, marginTop: 20, textTransform: 'uppercase' }}>Real client work · Sertler &amp; Associates</div>
      </div>
      <div>
        <Kicker n="03">What you get</Kicker>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {items.map((t, i) => (
            // Frames (from scene start) where Derek says each item.
            <Rise key={t} delay={[2, 48, 106, 210, 278, 316][i]}>
              <Card style={{ fontSize: 30, fontWeight: 650, minHeight: 130, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: MONO, fontSize: 18, color: BLUE }}>0{i + 1}</span>{t}
              </Card>
            </Rise>
          ))}
        </div>
      </div>
    </div>
  );
}

function Funnel() {
  const frame = useCurrentFrame();
  const steps = [
    { t: 'Attract', c: BLUE },
    { t: 'Convert', c: GREEN },
    { t: 'Retain', c: INK },
  ];
  const draw = interpolate(frame, [20, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const path = 'M0 380 C 220 360, 300 300, 480 250 S 820 120, 1100 40';
  return (
    <div>
      <Kicker n="04">Designed for growth</Kicker>
      <Rise><H size={84}>Attract, convert and <Em>retain more business.</Em></H></Rise>
      <div style={{ position: 'relative', marginTop: 50 }}>
        <svg viewBox="0 0 1100 420" style={{ width: 1100, overflow: 'visible' }}>
          <path d={path} fill="none" stroke={BLUE} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
          {steps.map((s, i) => {
            const x = [180, 560, 1000][i];
            const y = [345, 225, 75][i];
            const p = spring({ frame: frame - (30 + i * 30), fps: FPS, config: { damping: 15 } });
            return (
              <g key={s.t} opacity={p} transform={`translate(${x} ${y})`}>
                <circle r={18 * p} fill={s.c} />
                <text x={30} y={-26} fontFamily={SANS} fontWeight={720} fontSize={44} fill={INK}>{s.t}</text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

function NoNewSystem() {
  const lines = [
    { t: 'No new system to learn.', d: 0 },
    { t: 'No technology overhaul required.', d: 55 },
  ];
  return (
    <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 160 }}>
      <Kicker n="05">Nothing new to learn</Kicker>
      {lines.map((l) => (
        <Rise key={l.t} delay={l.d} style={{ display: 'flex', alignItems: 'center', gap: 36, marginBottom: 26 }}>
          <span style={{ width: 78, height: 78, borderRadius: 39, background: GREEN, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 44, fontWeight: 800 }}>✓</span>
          <H size={86}>{l.t}</H>
        </Rise>
      ))}
    </AbsoluteFill>
  );
}

function HandOff() {
  const frame = useCurrentFrame();
  const steps = ['A few conversations', 'Access to the relevant information', 'We take it from there'];
  return (
    <div>
      <Kicker n="06">How it starts</Kicker>
      <Rise><H size={84}>Simple for you. <Em>We do the work.</Em></H></Rise>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40, marginTop: 90, position: 'relative' }}>
        <div style={{ position: 'absolute', top: 40, left: 40, right: 40, height: 4, background: LINE }} />
        <div style={{ position: 'absolute', top: 40, left: 40, height: 4, background: BLUE, width: `${interpolate(frame, [20, 170], [0, 92], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}%` }} />
        {steps.map((s, i) => (
          <Rise key={s} delay={25 + i * 55}>
            <div style={{ width: 84, height: 84, borderRadius: 42, background: i === 2 ? BLUE : INK, color: '#fff', display: 'grid', placeItems: 'center', fontFamily: MONO, fontSize: 26, position: 'relative' }}>0{i + 1}</div>
            <div style={{ fontSize: 40, fontWeight: 680, marginTop: 30, maxWidth: 440, letterSpacing: -1 }}>{s}</div>
          </Rise>
        ))}
      </div>
    </div>
  );
}

function Team() {
  const frame = useCurrentFrame();
  const roles = ['Growth strategist', 'Data analyst', 'Web + marketing', 'Technology + AI'];
  const core = useIn(5);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 760px', gap: 60, height: '100%', alignItems: 'center' }}>
      <div>
        <Kicker n="07">Your outsourced team</Kicker>
        <Rise><H size={80}>Growth and technology, <Em>without the overhead.</Em></H></Rise>
      </div>
      <div style={{ position: 'relative', width: 760, height: 700 }}>
        {roles.map((r, i) => {
          const a = (i / roles.length) * Math.PI * 2 - Math.PI / 4 + frame * 0.002;
          const p = spring({ frame: frame - (30 + i * 22), fps: FPS, config: { damping: 15 } });
          const x = 380 + Math.cos(a) * 270 * p;
          const y = 350 + Math.sin(a) * 250 * p;
          return (
            <div key={r}>
              <svg style={{ position: 'absolute', inset: 0 }} width={760} height={700}>
                <line x1={380} y1={350} x2={x} y2={y} stroke={BLUE} strokeWidth={3} strokeDasharray="8 8" opacity={p} />
              </svg>
              <Card style={{ position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)', opacity: p, fontSize: 26, fontWeight: 680, whiteSpace: 'nowrap', padding: '18px 24px' }}>{r}</Card>
            </div>
          );
        })}
        <div style={{ position: 'absolute', left: 380, top: 350, transform: `translate(-50%, -50%) scale(${core})`, width: 230, height: 230, borderRadius: 18, background: BLUE, color: '#fff', display: 'grid', placeItems: 'center', textAlign: 'center', fontWeight: 780, fontSize: 32, letterSpacing: -1, boxShadow: `0 0 0 14px ${BLUE}22, 0 0 80px ${BLUE}55` }}>
          WRKSTREAM<br />team
        </div>
      </div>
    </div>
  );
}

function Programs() {
  const frame = useCurrentFrame();
  const pkgs = [
    { tag: 'Foundation', name: 'Growth Blueprint' },
    { tag: 'Build the engine', name: 'Growth Accelerator', featured: true },
    { tag: 'Ongoing partnership', name: 'Growth System' },
  ];
  const btn = useIn(150);
  const pulse = 1 + Math.sin(frame / 8) * 0.015 * btn;
  return (
    <div>
      <Kicker n="08">Get started</Kicker>
      <Rise><H size={80}>Choose your program. <Em>Book your kickoff.</Em></H></Rise>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginTop: 60 }}>
        {pkgs.map((p, i) => (
          <Rise key={p.name} delay={30 + i * 25}>
            <Card style={{ border: p.featured ? `3px solid ${BLUE}` : `2px solid ${LINE}`, minHeight: 190, position: 'relative' }}>
              {p.featured && <span style={{ position: 'absolute', top: -18, left: '50%', transform: 'translateX(-50%)', background: BLUE, color: '#fff', fontFamily: MONO, fontSize: 16, letterSpacing: 2, padding: '8px 16px', borderRadius: 30, textTransform: 'uppercase' }}>Most popular</span>}
              <div style={{ fontFamily: MONO, fontSize: 18, letterSpacing: 3, color: BLUE, textTransform: 'uppercase' }}>{p.tag}</div>
              <div style={{ fontSize: 44, fontWeight: 740, marginTop: 30, letterSpacing: -1.5 }}>{p.name}</div>
            </Card>
          </Rise>
        ))}
      </div>
      <div style={{ marginTop: 60, opacity: btn, transform: `scale(${pulse})`, transformOrigin: 'left center', display: 'inline-flex', alignItems: 'center', gap: 24, background: BLUE, color: '#fff', padding: '26px 40px', borderRadius: 8, fontFamily: MONO, fontSize: 26, letterSpacing: 3, textTransform: 'uppercase', fontWeight: 700 }}>
        Book your kickoff <span>↗</span>
      </div>
    </div>
  );
}

function EndCard() {
  const p = useIn(0);
  const q = useIn(25);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div style={{ fontSize: 180, fontWeight: 800, letterSpacing: -9, opacity: p, transform: `scale(${0.92 + p * 0.08})` }}>
        <span style={{ color: BLUE }}>WRK</span>STREAM
      </div>
      <div style={{ fontSize: 56, fontWeight: 600, marginTop: 30, opacity: q, letterSpacing: -1.5 }}>
        Built for businesses that <Em>want to move forward.</Em>
      </div>
      <div style={{ fontFamily: MONO, fontSize: 26, letterSpacing: 4, color: MUTED, marginTop: 60, opacity: q, textTransform: 'uppercase' }}>wrkstream.com</div>
    </AbsoluteFill>
  );
}

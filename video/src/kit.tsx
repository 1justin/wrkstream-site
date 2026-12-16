/*
 * Shared look for every WRKSTREAM explainer: brand tokens, the blueprint
 * paper, corner labels, scene timing and the small type components.
 */
import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadGeist } from '@remotion/google-fonts/Geist';
import { loadFont as loadGeistMono } from '@remotion/google-fonts/GeistMono';

export const { fontFamily: SANS } = loadGeist();
export const { fontFamily: MONO } = loadGeistMono();
export const SERIF = 'Georgia, serif';

export const FPS = 30;

/**
 * Each video opens on its cover for this many frames before the voice starts,
 * so any player that shows the first frame (phones, chat previews, file
 * browsers) shows a real thumbnail instead of blank paper.
 */
export const INTRO = FPS;

// Brand tokens, matching the website.
export const INK = '#101114';
export const BLUE = '#326bff';
export const RED = '#f04455';
export const GREEN = '#32c896';
export const MUTED = '#5b6270';
export const LINE = '#dfe3ea';

export type Scene = { at: number; C: () => ReactNode };

/** Cover first, then the scenes over the voiceover, with the corner labels on top. */
/**
 * `fit` shrinks every scene towards the top of the frame so nothing sits in the
 * bottom fifth, where the website draws captions (`line:80%` in the .vtt files).
 * Scenes laid out with that band in mind leave it at 1.
 */
export function Explainer({ audio, audioSeconds, scenes, cover, chrome, fit = 1 }: {
  audio: string; audioSeconds: number; scenes: Scene[]; cover: ReactNode; chrome: [string, string]; fit?: number;
}) {
  const frame = useCurrentFrame();
  const coverOut = interpolate(frame, [INTRO - 2, INTRO + 8], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ background: '#fff', fontFamily: SANS, color: INK }}>
      <Paper />
      {coverOut > 0 && <AbsoluteFill style={{ opacity: coverOut }}>{cover}</AbsoluteFill>}
      <Sequence from={INTRO}>
        <Scenes audio={audio} audioSeconds={audioSeconds} scenes={scenes} fit={fit} />
      </Sequence>
      <Chrome right={chrome[0]} left={chrome[1]} />
    </AbsoluteFill>
  );
}

/** Static thumbnail: the site poster and the video's first frame. */
export function CoverStill({ cover, chrome }: { cover: ReactNode; chrome: [string, string] }) {
  return (
    <AbsoluteFill style={{ background: '#fff', fontFamily: SANS, color: INK }}>
      <Paper />
      {cover}
      <Chrome right={chrome[0]} left={chrome[1]} />
    </AbsoluteFill>
  );
}

export function PlayButton() {
  return (
    <div style={{ position: 'absolute', right: 230, top: '50%', transform: 'translateY(-50%)', width: 260, height: 260, borderRadius: '50%', background: BLUE, display: 'grid', placeItems: 'center', boxShadow: `0 0 0 26px ${BLUE}22, 0 40px 90px rgba(50,107,255,0.35)` }}>
      <div style={{ width: 0, height: 0, marginLeft: 22, borderTop: '54px solid transparent', borderBottom: '54px solid transparent', borderLeft: `88px solid #fff` }} />
    </div>
  );
}

function Scenes({ audio, audioSeconds, scenes, fit }: { audio: string; audioSeconds: number; scenes: Scene[]; fit: number }) {
  const end = Math.round((audioSeconds + 1.5) * FPS);
  return (
    <>
      <Audio src={staticFile(audio)} />
      {scenes.map(({ at, C }, i) => {
        const start = Math.round(at * FPS);
        const next = scenes[i + 1];
        const len = (next ? Math.round(next.at * FPS) : end) - start;
        return (
          <Sequence key={i} from={start} durationInFrames={len}>
            <SceneFrame len={len} fit={fit}><C /></SceneFrame>
          </Sequence>
        );
      })}
    </>
  );
}

export function Paper() {
  const frame = useCurrentFrame();
  const drift = (frame * 0.15) % 40;
  const grid = (size: number, alpha: string, w: number) =>
    `linear-gradient(${BLUE}${alpha} ${w}px, transparent ${w}px) 0 ${drift}px / ${size}px ${size}px, linear-gradient(90deg, ${BLUE}${alpha} ${w}px, transparent ${w}px) ${drift}px 0 / ${size}px ${size}px`;
  // One uniform grid: every line the same weight and colour, no heavier lines every fifth square.
  return <AbsoluteFill style={{ background: `${grid(40, '18', 2)}, #fbfcff` }} />;
}

/** Corner labels like a technical drawing. */
function Chrome({ right, left }: { right: string; left: string }) {
  const label: CSSProperties = { position: 'absolute', fontFamily: MONO, fontSize: 18, letterSpacing: 3, textTransform: 'uppercase', color: MUTED };
  return (
    <AbsoluteFill>
      <div style={{ ...label, top: 48, left: 64 }}><b style={{ color: BLUE }}>WRK</b><b style={{ color: INK }}>STREAM</b></div>
      <div style={{ ...label, top: 48, right: 64 }}>{right}</div>
      <div style={{ ...label, bottom: 44, left: 64 }}>{left}</div>
    </AbsoluteFill>
  );
}

function SceneFrame({ len, fit, children }: { len: number; fit: number; children: ReactNode }) {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 8, len - 8, len], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const y = interpolate(frame, [0, 12], [18, 0], { extrapolateRight: 'clamp' });
  return <AbsoluteFill style={{ opacity, transform: `translateY(${y}px) scale(${fit})`, transformOrigin: 'top center', padding: '150px 160px 130px' }}>{children}</AbsoluteFill>;
}

export function useIn(delay = 0) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping: 18, mass: 0.7 } });
}

export function Rise({ delay = 0, children, style }: { delay?: number; children: ReactNode; style?: CSSProperties }) {
  const p = useIn(delay);
  return <div style={{ opacity: p, transform: `translateY(${(1 - p) * 30}px)`, ...style }}>{children}</div>;
}

export const Kicker = ({ n, children }: { n: string; children: ReactNode }) => (
  <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: 4, textTransform: 'uppercase', color: MUTED, marginBottom: 34 }}>
    <span style={{ color: BLUE }}>{n}</span> / {children}
  </div>
);

export const H = ({ children, size = 104 }: { children: ReactNode; size?: number }) => (
  <h1 style={{ margin: 0, fontSize: size, lineHeight: 1.02, letterSpacing: -size * 0.045, fontWeight: 760 }}>{children}</h1>
);
export const Em = ({ children, color = BLUE }: { children: ReactNode; color?: string }) => (
  <em style={{ fontFamily: SERIF, fontWeight: 400, fontStyle: 'italic', color, letterSpacing: -2 }}>{children}</em>
);

export const Card = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => (
  <div style={{ background: '#fff', border: `2px solid ${LINE}`, borderRadius: 10, padding: '28px 32px', boxShadow: '0 20px 50px rgba(19,33,57,0.08)', ...style }}>{children}</div>
);

/** Closing card shared by every explainer. */
export function EndCard() {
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

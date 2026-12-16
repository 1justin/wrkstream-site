import { AbsoluteFill, interpolate, spring, useCurrentFrame } from 'remotion';
import { BLUE, Card, CoverStill, Em, EndCard, Explainer, FPS, GREEN, H, INK, Kicker, LINE, MONO, MUTED, PlayButton, RED, Rise, SANS, type Scene, useIn } from './kit';

/*
 * Environmental + waste explainer, cut to public/environmental-voiceover.mp3
 * (Derek). `at` = silence_end of the pause before each line, minus ~0.15s:
 *   ffmpeg -i public/environmental-voiceover.mp3 -af silencedetect=noise=-35dB:d=0.3 -f null -
 * Everything shown is illustrative: no customers, results or integrations.
 */
const CHROME: [string, string] = ['Environmental + waste', 'wrkstream.com'];

/** Seconds -> frames, relative to a scene's start. */
const f = (s: number) => Math.round(s * FPS);

const SCENES: Scene[] = [
  { at: 0, C: Complex },
  { at: 4.46, C: NotHarder },
  { at: 7.01, C: Scattered },
  { at: 14.67, C: SlowDown },
  { at: 17.54, C: KeepingUp },
  { at: 23.23, C: Enter },
  { at: 25.32, C: Combine },
  { at: 33.48, C: Capabilities },
  { at: 43.23, C: Alongside },
  { at: 53.63, C: NoUnnecessary },
  { at: 58.58, C: Practical },
  { at: 64.82, C: Network },
  { at: 70.65, C: EndCard },
];

export const EnvironmentalExplainer = ({ audioSeconds }: { audioSeconds: number }) => (
  <Explainer audio="environmental-voiceover.mp3" audioSeconds={audioSeconds} scenes={SCENES} cover={<CoverContent />} chrome={CHROME} fit={0.9} />
);

export const EnvironmentalCover = () => <CoverStill cover={<CoverContent />} chrome={CHROME} />;

function CoverContent() {
  return (
    <AbsoluteFill style={{ padding: '150px 160px 130px', justifyContent: 'center' }}>
      <Kicker n="▶">Watch · Environmental + waste</Kicker>
      <div style={{ maxWidth: 1180 }}><H size={116}>You run the operation.<br /><Em>We’ll help make the technology work.</Em></H></div>
      <div style={{ marginTop: 50, fontSize: 38, fontWeight: 500, color: MUTED, letterSpacing: -0.8, maxWidth: 1000 }}>
        Your technology partner for smarter, more connected operations.
      </div>
      <PlayButton />
    </AbsoluteFill>
  );
}

const center = { height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' } as const;

/* ---------- scenes ---------- */

/** A simple line drawing of a site: scale house, trucks, cells, a transfer building. */
function Complex() {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [0, 70], [0, 1], { extrapolateRight: 'clamp' });
  const truck = interpolate(frame, [20, 130], [-120, 520], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const labels = [
    { t: 'Scale house', x: 30, y: 290, d: 20 },
    { t: 'Transfer', x: 430, y: 180, d: 34 },
    { t: 'Landfill cells', x: 640, y: 420, d: 48 },
    { t: 'Permits + reporting', x: 560, y: 150, d: 62 },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 860px', gap: 60, height: '100%', alignItems: 'center' }}>
      <div>
        <Kicker n="01">Your operation</Kicker>
        <Rise><H size={84}>Running the business is <Em>complex enough.</Em></H></Rise>
      </div>
      <div style={{ position: 'relative', height: 560 }}>
        <svg viewBox="0 0 860 560" width={860} style={{ position: 'absolute', inset: 0 }}>
          <g fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw}>
            <path d="M0 470 H860" pathLength={1} />
            <path d="M60 470 V380 H200 V470 M90 380 V350 H170 V380" pathLength={1} />
            <path d="M380 470 V260 L480 210 L580 260 V470 M440 470 V380 H520 V470" pathLength={1} />
            <path d="M600 470 C 650 380, 760 350, 860 360" pathLength={1} />
            <path d="M640 470 C 690 420, 780 400, 860 410" pathLength={1} />
          </g>
          <g transform={`translate(${truck} 418)`}>
            <rect width={110} height={42} rx={4} fill={BLUE} />
            <rect x={110} y={12} width={36} height={30} rx={4} fill={INK} />
            <circle cx={26} cy={50} r={10} fill={INK} />
            <circle cx={120} cy={50} r={10} fill={INK} />
          </g>
          <rect x={250} y={466} width={90} height={10} fill={GREEN} opacity={draw} />
        </svg>
        {labels.map((l) => {
          const p = spring({ frame: frame - l.d, fps: FPS, config: { damping: 15 } });
          return (
            <div key={l.t} style={{ position: 'absolute', left: l.x, top: l.y, opacity: p, transform: `translateY(${(1 - p) * 16}px)`, fontFamily: MONO, fontSize: 19, letterSpacing: 2, textTransform: 'uppercase', background: '#fff', border: `2px solid ${LINE}`, padding: '8px 12px', borderRadius: 6 }}>{l.t}</div>
          );
        })}
      </div>
    </div>
  );
}

function NotHarder() {
  const p = useIn(2);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div style={{ opacity: p, transform: `scale(${0.94 + p * 0.06})` }}>
        <H size={150}>Technology shouldn’t<br /><Em>make it harder.</Em></H>
      </div>
    </AbsoluteFill>
  );
}

function Scattered() {
  const frame = useCurrentFrame();
  const items = [
    { t: 'Disconnected systems', x: 80, y: 40, d: f(0.2) },
    { t: 'Manual processes', x: 820, y: 0, d: f(1.9) },
    { t: 'Repetitive paperwork', x: 300, y: 300, d: f(3.4) },
    { t: 'Spreadsheets', x: 1040, y: 250, d: f(5.0) },
    { t: 'Email threads', x: 640, y: 470, d: f(5.6) },
  ];
  const links: [number, number][] = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 4]];
  const pos = (i: number) => ({ x: items[i].x + 190, y: items[i].y + 40 });
  return (
    <div>
      <Kicker n="02">Sound familiar?</Kicker>
      <Rise><H size={80}>Information everywhere. <Em>Nothing connected.</Em></H></Rise>
      <div style={{ position: 'relative', height: 600, marginTop: 40 }}>
        <svg width={1600} height={600} style={{ position: 'absolute', inset: 0 }}>
          {links.map(([a, b]) => {
            const p = interpolate(frame, [Math.max(items[a].d, items[b].d) + 6, Math.max(items[a].d, items[b].d) + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            const A = pos(a);
            const B = pos(b);
            const mx = (A.x + B.x) / 2;
            const my = (A.y + B.y) / 2;
            return (
              <g key={`${a}${b}`} opacity={p}>
                <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={RED} strokeWidth={3} strokeDasharray="10 12" />
                <circle cx={mx} cy={my} r={16} fill="#fff" stroke={RED} strokeWidth={3} />
                <text x={mx} y={my + 6} textAnchor="middle" fontFamily={MONO} fontSize={18} fill={RED}>×</text>
              </g>
            );
          })}
        </svg>
        {items.map((it, i) => {
          const p = spring({ frame: frame - it.d, fps: FPS, config: { damping: 13 } });
          const wob = Math.sin((frame + i * 17) / 9) * 2 * p;
          return (
            <div key={it.t} style={{ position: 'absolute', left: it.x, top: it.y, width: 380, opacity: p, transform: `scale(${0.75 + p * 0.25}) rotate(${wob}deg)` }}>
              <Card style={{ fontSize: 32, fontWeight: 680, textAlign: 'center', padding: '22px 26px' }}>{it.t}</Card>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SlowDown() {
  const frame = useCurrentFrame();
  const fill = interpolate(frame, [6, 40, 85], [0, 58, 64], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const stall = interpolate(frame, [40, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={center}>
      <Kicker n="03">The cost</Kicker>
      <Rise><H size={88}>It slows down <Em>even the best operations.</Em></H></Rise>
      <div style={{ marginTop: 90, height: 34, borderRadius: 17, background: LINE, position: 'relative', overflow: 'hidden', maxWidth: 1400 }}>
        <div style={{ position: 'absolute', inset: 0, width: `${fill}%`, background: `linear-gradient(90deg, ${BLUE}, ${stall > 0.5 ? RED : BLUE})`, borderRadius: 17 }} />
      </div>
      <div style={{ marginTop: 24, display: 'flex', gap: 40, fontFamily: MONO, fontSize: 20, letterSpacing: 3, textTransform: 'uppercase', color: MUTED, opacity: stall }}>
        <span style={{ color: RED }}>■ Waiting on paperwork</span><span style={{ color: RED }}>■ Re-keying data</span><span style={{ color: RED }}>■ Chasing answers</span>
      </div>
    </div>
  );
}

function KeepingUp() {
  const frame = useCurrentFrame();
  const tags = ['AI tools', 'New platforms', 'Integrations', 'Automation', 'Data + reporting', 'Cloud software', 'Vendor pitches', 'Mobile apps'];
  const you = useIn(f(3.2));
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 760px', gap: 80, height: '100%', alignItems: 'center' }}>
      <div>
        <Kicker n="04">Keeping up</Kicker>
        <Rise><H size={80}>Technology moves fast. <Em>You have a business to run.</Em></H></Rise>
      </div>
      <div style={{ position: 'relative', height: 620, overflow: 'hidden' }}>
        {tags.map((t, i) => {
          const y = 60 + (i % 4) * 140;
          const x = 820 - ((frame * (7 + (i % 3) * 2) + i * 260) % 1200);
          return (
            <div key={t} style={{ position: 'absolute', left: x, top: y + (i > 3 ? 70 : 0), fontFamily: MONO, fontSize: 22, letterSpacing: 2, textTransform: 'uppercase', color: MUTED, background: '#fff', border: `2px solid ${LINE}`, padding: '12px 18px', borderRadius: 30, whiteSpace: 'nowrap' }}>{t}</div>
          );
        })}
        <div style={{ position: 'absolute', left: '50%', top: '50%', transform: `translate(-50%, -50%) scale(${0.8 + you * 0.2})`, opacity: you }}>
          <Card style={{ fontSize: 40, fontWeight: 760, padding: '34px 44px', background: INK, color: '#fff', border: `2px solid ${INK}`, whiteSpace: 'nowrap' }}>Your operation</Card>
        </div>
      </div>
    </div>
  );
}

function Enter() {
  const p = useIn(2);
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

function Combine() {
  const frame = useCurrentFrame();
  const a = spring({ frame: frame - 6, fps: FPS, config: { damping: 16 } });
  const b = spring({ frame: frame - f(2.2), fps: FPS, config: { damping: 16 } });
  const merge = interpolate(frame, [f(4.2), f(5.6)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const out = useIn(f(5.8));
  const gap = 150 - merge * 90;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '900px 1fr', gap: 60, height: '100%', alignItems: 'center' }}>
      <svg viewBox="0 0 900 640" width={900}>
        <g opacity={a}>
          <circle cx={450 - gap} cy={300} r={210 * a} fill={GREEN} fillOpacity={0.14} stroke={GREEN} strokeWidth={4} />
          <text x={450 - gap - 70} y={300} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} fill={INK}>Industry</text>
          <text x={450 - gap - 70} y={338} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} fill={INK}>experience</text>
        </g>
        <g opacity={b}>
          <circle cx={450 + gap} cy={300} r={210 * b} fill={BLUE} fillOpacity={0.12} stroke={BLUE} strokeWidth={4} />
          <text x={450 + gap + 70} y={300} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} fill={INK}>Technology</text>
          <text x={450 + gap + 70} y={338} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} fill={INK}>expertise</text>
        </g>
        <g opacity={out} transform={`translate(450 600)`}>
          <rect x={-190} y={-34} width={380} height={68} rx={34} fill={INK} />
          <text y={11} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={28} fill="#fff">Operate smarter</text>
        </g>
      </svg>
      <div>
        <Kicker n="05">What we bring</Kicker>
        <Rise delay={6}><H size={76}>Industry experience. <Em>Modern technology.</Em></H></Rise>
      </div>
    </div>
  );
}

function Capabilities() {
  const frame = useCurrentFrame();
  const systems = ['Scale house', 'Ticketing', 'Billing', 'Dispatch', 'Accounting'];
  const caps = [
    { t: 'Connect existing systems', d: f(0.3) },
    { t: 'Automate repetitive work', d: f(2.3) },
    { t: 'Develop custom software', d: f(4.9) },
    { t: 'Put AI to work where it makes sense', d: f(6.6) },
  ];
  const connect = interpolate(frame, [f(0.6), f(2.0)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '760px 1fr', gap: 80, height: '100%', alignItems: 'center' }}>
      <div style={{ position: 'relative', height: 640 }}>
        <svg width={760} height={640} style={{ position: 'absolute', inset: 0 }}>
          {systems.map((_, i) => {
            const y = 60 + i * 130;
            return <path key={i} d={`M260 ${y} C 400 ${y}, 420 320, 560 320`} fill="none" stroke={BLUE} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - connect} />;
          })}
        </svg>
        {systems.map((t, i) => (
          <div key={t} style={{ position: 'absolute', left: 0, top: 60 + i * 130 - 34 }}>
            <Card style={{ width: 260, padding: '18px 24px', fontSize: 28, fontWeight: 680 }}>{t}</Card>
          </div>
        ))}
        <div style={{ position: 'absolute', left: 560, top: 320, transform: `translate(0, -50%) scale(${0.85 + connect * 0.15})`, width: 190, height: 190, borderRadius: 18, background: connect > 0.95 ? GREEN : BLUE, color: '#fff', display: 'grid', placeItems: 'center', textAlign: 'center', fontWeight: 760, fontSize: 28, boxShadow: `0 0 0 14px ${BLUE}22` }}>
          One<br />connected<br />view
        </div>
      </div>
      <div>
        <Kicker n="06">From connecting to building</Kicker>
        <div style={{ display: 'grid', gap: 18 }}>
          {caps.map((c, i) => (
            <Rise key={c.t} delay={c.d}>
              <Card style={{ display: 'flex', alignItems: 'center', gap: 22, fontSize: 34, fontWeight: 680, padding: '24px 30px' }}>
                <span style={{ fontFamily: MONO, fontSize: 20, color: BLUE }}>0{i + 1}</span>{c.t}
              </Card>
            </Rise>
          ))}
        </div>
      </div>
    </div>
  );
}

function Alongside() {
  const plus = useIn(f(2.6));
  const line = useIn(f(5.3));
  return (
    <div style={center}>
      <Kicker n="07">Alongside your team</Kicker>
      <Rise><H size={80}>Complement your IT team. <Em>Extend your organization.</Em></H></Rise>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40, marginTop: 80 }}>
        <Rise delay={f(1.0)}>
          <Card style={{ width: 560, minHeight: 200 }}>
            <div style={{ fontFamily: MONO, fontSize: 18, letterSpacing: 3, color: MUTED, textTransform: 'uppercase' }}>Your IT team or provider</div>
            <div style={{ fontSize: 40, fontWeight: 740, marginTop: 24, letterSpacing: -1 }}>Keeps systems running</div>
          </Card>
        </Rise>
        <div style={{ fontSize: 90, fontWeight: 300, color: BLUE, opacity: plus, transform: `scale(${plus})` }}>+</div>
        <Rise delay={f(2.8)}>
          <Card style={{ width: 560, minHeight: 200, background: BLUE, color: '#fff', border: `2px solid ${BLUE}` }}>
            <div style={{ fontFamily: MONO, fontSize: 18, letterSpacing: 3, color: '#dce5ff', textTransform: 'uppercase' }}>WRKSTREAM</div>
            <div style={{ fontSize: 40, fontWeight: 740, marginTop: 24, letterSpacing: -1 }}>Moves the business forward</div>
          </Card>
        </Rise>
      </div>
      <div style={{ marginTop: 50, opacity: line, fontSize: 40, fontWeight: 600, letterSpacing: -1 }}>
        Expertise and direction, <Em>when you need it.</Em>
      </div>
    </div>
  );
}

function NoUnnecessary() {
  const lines = [
    { t: 'No unnecessary technology.', d: 0 },
    { t: 'No replacing systems that already work.', d: f(2.2) },
  ];
  return (
    <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 160 }}>
      <Kicker n="08">Practical by design</Kicker>
      {lines.map((l) => (
        <Rise key={l.t} delay={l.d} style={{ display: 'flex', alignItems: 'center', gap: 36, marginBottom: 26 }}>
          <span style={{ width: 78, height: 78, borderRadius: 39, background: GREEN, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 44, fontWeight: 800, flexShrink: 0 }}>✓</span>
          <H size={84}>{l.t}</H>
        </Rise>
      ))}
    </AbsoluteFill>
  );
}

function Practical() {
  const items = [
    { t: 'Your people', d: f(2.6), c: BLUE },
    { t: 'Your processes', d: f(3.5), c: GREEN },
    { t: 'Your business goals', d: f(4.5), c: INK },
  ];
  return (
    <div style={center}>
      <Kicker n="09">Built around you</Kicker>
      <Rise><H size={84}>Practical solutions, <Em>designed around…</Em></H></Rise>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28, marginTop: 70 }}>
        {items.map((it) => (
          <Rise key={it.t} delay={it.d}>
            <Card style={{ minHeight: 240, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', borderTop: `8px solid ${it.c}` }}>
              <span style={{ fontSize: 56, fontWeight: 740, letterSpacing: -2 }}>{it.t}</span>
            </Card>
          </Rise>
        ))}
      </div>
    </div>
  );
}

function Network() {
  const frame = useCurrentFrame();
  const sites = [
    { x: 300, y: 300 }, { x: 520, y: 140 }, { x: 560, y: 420 }, { x: 120, y: 140 },
    { x: 110, y: 470 }, { x: 700, y: 280 }, { x: 360, y: 540 },
  ];
  const explore = useIn(f(4.0));
  const btn = useIn(f(4.6));
  const pulse = 1 + Math.sin(frame / 8) * 0.015 * btn;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 800px', gap: 60, height: '100%', alignItems: 'center' }}>
      <div>
        <Kicker n="10">Let’s talk</Kicker>
        <Rise><H size={78}>One facility <Em>or an entire network.</Em></H></Rise>
        <div style={{ opacity: explore, marginTop: 40, fontSize: 46, fontWeight: 600, letterSpacing: -1.2 }}>Let’s explore what’s possible.</div>
        <div style={{ marginTop: 50, opacity: btn, transform: `scale(${pulse})`, transformOrigin: 'left center', display: 'inline-flex', alignItems: 'center', gap: 24, background: BLUE, color: '#fff', padding: '26px 40px', borderRadius: 8, fontFamily: MONO, fontSize: 26, letterSpacing: 3, textTransform: 'uppercase', fontWeight: 700 }}>
          Schedule an introduction <span>↗</span>
        </div>
      </div>
      <svg viewBox="0 0 800 640" width={800}>
        {sites.slice(1).map((st, i) => {
          const p = spring({ frame: frame - (f(1.8) + i * 6), fps: FPS, config: { damping: 15 } });
          return <line key={i} x1={sites[0].x} y1={sites[0].y} x2={sites[0].x + (st.x - sites[0].x) * p} y2={sites[0].y + (st.y - sites[0].y) * p} stroke={BLUE} strokeWidth={3} strokeDasharray="8 8" />;
        })}
        {sites.map((st, i) => {
          const p = i === 0 ? spring({ frame: frame - 4, fps: FPS, config: { damping: 14 } }) : spring({ frame: frame - (f(1.8) + (i - 1) * 6 + 8), fps: FPS, config: { damping: 14 } });
          return (
            <g key={i} transform={`translate(${st.x} ${st.y}) scale(${p})`} opacity={p}>
              <rect x={-44} y={-30} width={88} height={60} rx={8} fill={i === 0 ? INK : '#fff'} stroke={i === 0 ? INK : BLUE} strokeWidth={3} />
              <path d="M-22 12 V-6 L0 -18 L22 -6 V12" fill="none" stroke={i === 0 ? '#fff' : BLUE} strokeWidth={4} strokeLinejoin="round" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

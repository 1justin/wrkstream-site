import { AbsoluteFill, interpolate, spring, useCurrentFrame } from 'remotion';
import { BLUE, Card, CoverStill, Em, EndCard, Explainer, FPS, GREEN, H, INK, Kicker, LINE, MONO, MUTED, PlayButton, RED, Rise, SANS, type Scene, useIn } from './kit';

/*
 * Project Move In explainer, cut to public/move-in-voiceover.mp3 (Derek).
 * `at` = silence_end of the pause before each line, minus ~0.15s:
 *   ffmpeg -i public/move-in-voiceover.mp3 -af silencedetect=noise=-35dB:d=0.3 -f null -
 * Everything shown is illustrative: no real residents, results or integrations.
 */
const CHROME: [string, string] = ['Senior living · Project Move In', 'wrkstream.com'];

/** Seconds -> frames, relative to a scene's start. */
const f = (s: number) => Math.round(s * FPS);

const SCENES: Scene[] = [
  { at: 0, C: Moment },
  { at: 7.06, C: Juggling },
  { at: 15.02, C: TeamLoad },
  { at: 19.2, C: Portfolio },
  { at: 23.65, C: Smarter },
  { at: 25.6, C: Introducing },
  { at: 28.86, C: Plan },
  { at: 37.09, C: Choice },
  { at: 42.41, C: Coordination },
  { at: 49.2, C: Faster },
  { at: 53.52, C: Visibility },
  { at: 62.01, C: Operators },
  { at: 69.38, C: Complement },
  { at: 76.3, C: Managed },
  { at: 80.07, C: Benefits },
  { at: 87.96, C: OneOrFifty },
  { at: 95.72, C: EndCard },
];

export const MoveInExplainer = ({ audioSeconds }: { audioSeconds: number }) => (
  <Explainer audio="move-in-voiceover.mp3" audioSeconds={audioSeconds} scenes={SCENES} cover={<CoverContent />} chrome={CHROME} fit={0.9} />
);

export const MoveInCover = () => <CoverStill cover={<CoverContent />} chrome={CHROME} />;

function CoverContent() {
  return (
    <AbsoluteFill style={{ padding: '150px 160px 130px', justifyContent: 'center' }}>
      <Kicker n="▶">Watch · Project Move In</Kicker>
      <div style={{ maxWidth: 1180 }}><H size={124}>A better move‑in<br />experience.<br /><Em>At every community.</Em></H></div>
      <div style={{ marginTop: 50, fontSize: 38, fontWeight: 500, color: MUTED, letterSpacing: -0.8, maxWidth: 1000 }}>
        Intelligent, managed resident relocation for senior living communities and operators.
      </div>
      <PlayButton />
    </AbsoluteFill>
  );
}

/* ---------- scenes ---------- */

function Moment() {
  const key = useIn(f(3.5));
  const frame = useCurrentFrame();
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 560px', gap: 80, height: '100%', alignItems: 'center' }}>
      <div>
        <Kicker n="01">A big moment</Kicker>
        <Rise><H size={96}>A new home. <Em>A new chapter.</Em></H></Rise>
        <Rise delay={f(3.5)}><div style={{ marginTop: 50, fontSize: 44, fontWeight: 560, color: MUTED, letterSpacing: -1 }}>For residents and their families, it should feel <span style={{ color: INK }}>exciting.</span></div></Rise>
      </div>
      <div style={{ position: 'relative', height: 560, display: 'grid', placeItems: 'center' }}>
        <svg viewBox="0 0 400 400" width={460} style={{ transform: `translateY(${Math.sin(frame / 20) * 6}px)` }}>
          <path d="M60 190 L200 70 L340 190 V340 H60 Z" fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <rect x={170} y={240} width={60} height={100} rx={6} fill={BLUE} />
          <circle cx={218} cy={292} r={5} fill="#fff" />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const a = (i / 6) * Math.PI * 2 + frame / 40;
            return <circle key={i} cx={200 + Math.cos(a) * 180 * key} cy={200 + Math.sin(a) * 180 * key} r={9} fill={[BLUE, GREEN, '#ffd76a'][i % 3]} opacity={key} />;
          })}
        </svg>
        <Card style={{ position: 'absolute', bottom: 10, opacity: key, transform: `translateY(${(1 - key) * 30}px)`, fontSize: 30, fontWeight: 700, display: 'flex', gap: 16, alignItems: 'center' }}>
          <span style={{ width: 16, height: 16, borderRadius: 8, background: GREEN }} />Welcome home
        </Card>
      </div>
    </div>
  );
}

function Juggling() {
  const frame = useCurrentFrame();
  const items = [
    { t: 'Movers', x: 120, y: 60, d: f(1.9) },
    { t: 'Downsizing', x: 760, y: 20, d: f(2.7) },
    { t: 'Packing', x: 1180, y: 160, d: f(3.5) },
    { t: 'Phone call', x: 300, y: 330, d: f(4.6) },
    { t: 'Phone call', x: 860, y: 300, d: f(5.0) },
    { t: 'Phone call', x: 1260, y: 420, d: f(5.4) },
    { t: 'Phone call', x: 80, y: 520, d: f(5.8) },
    { t: 'Phone call', x: 620, y: 560, d: f(6.2) },
  ];
  return (
    <div>
      <Kicker n="02">Instead</Kicker>
      <Rise><H size={84}>Juggling it all, <Em>one call at a time.</Em></H></Rise>
      <div style={{ position: 'relative', height: 620, marginTop: 30 }}>
        {items.map((it, i) => {
          const p = spring({ frame: frame - it.d, fps: FPS, config: { damping: 12 } });
          const wob = Math.sin((frame + i * 13) / 6) * 4 * p;
          const call = it.t === 'Phone call';
          return (
            <div key={i} style={{ position: 'absolute', left: it.x, top: it.y, opacity: p, transform: `scale(${0.7 + p * 0.3}) rotate(${wob}deg)` }}>
              <Card style={{ fontSize: 32, fontWeight: 680, display: 'flex', alignItems: 'center', gap: 16, padding: '20px 26px', borderColor: call ? RED : LINE }}>
                <span style={{ fontFamily: MONO, fontSize: 20, color: call ? RED : BLUE }}>{call ? '☎' : '■'}</span>{it.t}
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TeamLoad() {
  const frame = useCurrentFrame();
  const rows = ['Confirm moving date', 'Call the mover back', 'Check on downsizing', 'Update the family', 'Chase the floor plan', 'Follow up again'];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 760px', gap: 80, height: '100%', alignItems: 'center' }}>
      <div>
        <Kicker n="03">Your team</Kicker>
        <Rise><H size={88}>Every move‑in becomes <Em>another project.</Em></H></Rise>
      </div>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ background: INK, color: '#fff', fontFamily: MONO, fontSize: 18, letterSpacing: 3, padding: '18px 28px', textTransform: 'uppercase' }}>To do · move-in</div>
        {rows.map((r, i) => {
          const p = spring({ frame: frame - (8 + i * 14), fps: FPS, config: { damping: 16 } });
          return (
            <div key={r} style={{ opacity: p, transform: `translateX(${(1 - p) * 40}px)`, display: 'flex', alignItems: 'center', gap: 20, padding: '20px 28px', borderTop: `2px solid ${LINE}`, fontSize: 30, fontWeight: 600 }}>
              <span style={{ width: 26, height: 26, borderRadius: 5, border: `3px solid ${MUTED}` }} />{r}
            </div>
          );
        })}
      </Card>
    </div>
  );
}

function Portfolio() {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '760px 1fr', gap: 80, height: '100%', alignItems: 'center' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18 }}>
        {Array.from({ length: 12 }).map((_, i) => {
          const p = spring({ frame: frame - (i < 1 ? 0 : 10 + i * 6), fps: FPS, config: { damping: 15 } });
          const jitter = Math.sin((frame + i * 9) / 4) * 3 * p;
          return (
            <div key={i} style={{ opacity: p, transform: `scale(${p}) rotate(${jitter}deg)`, height: 150, borderRadius: 10, background: '#fff', border: `2px solid ${i % 3 === 1 ? RED : LINE}`, padding: 16, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: MONO, fontSize: 15, letterSpacing: 2, color: MUTED }}>COMMUNITY {String(i + 1).padStart(2, '0')}</span>
              <svg viewBox="0 0 100 40"><path d={`M0 ${20 + (i % 4) * 4} C 30 ${i % 2 ? 0 : 40}, 60 ${i % 2 ? 40 : 0}, 100 20`} stroke={i % 3 === 1 ? RED : MUTED} strokeWidth={3} fill="none" /></svg>
            </div>
          );
        })}
      </div>
      <div>
        <Kicker n="04">Across a portfolio</Kicker>
        <Rise><H size={84}>Across communities, <Em>complexity only grows.</Em></H></Rise>
      </div>
    </div>
  );
}

function Smarter() {
  const p = useIn(2);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div style={{ opacity: p, transform: `scale(${0.94 + p * 0.06})` }}>
        <H size={150}>What if there was <Em>a smarter way?</Em></H>
      </div>
    </AbsoluteFill>
  );
}

function Introducing() {
  const p = useIn(2);
  const q = useIn(f(1.6));
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ fontFamily: MONO, fontSize: 26, letterSpacing: 5, color: MUTED, textTransform: 'uppercase', opacity: p, marginBottom: 30 }}>Introducing</div>
      <div style={{ fontSize: 190, fontWeight: 800, letterSpacing: -9, opacity: p, transform: `scale(${0.9 + p * 0.1})` }}>
        Project <span style={{ color: BLUE }}>Move In</span>
      </div>
      <div style={{ height: 6, background: BLUE, width: 1100 * p, marginTop: 30, borderRadius: 3 }} />
      <div style={{ fontFamily: MONO, fontSize: 26, letterSpacing: 5, color: MUTED, textTransform: 'uppercase', opacity: q, marginTop: 30 }}>
        by <b style={{ color: BLUE }}>WRK</b><b style={{ color: INK }}>STREAM</b>
      </div>
    </AbsoluteFill>
  );
}

function Plan() {
  const frame = useCurrentFrame();
  const chips = [
    { t: 'Needs', d: f(4.9) },
    { t: 'Timing', d: f(5.9) },
    { t: 'Preferences', d: f(6.6) },
  ];
  const spark = useIn(f(0.4));
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 700px', gap: 80, height: '100%', alignItems: 'center' }}>
      <div>
        <Kicker n="05">Intelligent automation</Kicker>
        <Rise><H size={84}>A personal move‑in plan <Em>for every resident.</Em></H></Rise>
      </div>
      <Card style={{ padding: 40, position: 'relative' }}>
        <div style={{ position: 'absolute', top: -26, right: 30, background: BLUE, color: '#fff', fontFamily: MONO, fontSize: 18, letterSpacing: 2, padding: '10px 18px', borderRadius: 30, opacity: spark, transform: `scale(${spark})` }}>✦ AUTOMATED</div>
        <div style={{ fontFamily: MONO, fontSize: 18, letterSpacing: 3, color: MUTED, textTransform: 'uppercase' }}>Move-in plan · Illustrative</div>
        <div style={{ fontSize: 46, fontWeight: 740, marginTop: 14, letterSpacing: -1.5 }}>Resident A</div>
        <div style={{ height: 4, background: LINE, margin: '28px 0', position: 'relative' }}>
          <div style={{ position: 'absolute', inset: 0, width: `${interpolate(frame, [f(1), f(7.5)], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}%`, background: BLUE }} />
        </div>
        <div style={{ display: 'grid', gap: 16 }}>
          {chips.map((c) => (
            <Rise key={c.t} delay={c.d}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 34, fontWeight: 650 }}>
                <span style={{ width: 40, height: 40, borderRadius: 20, background: GREEN, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 22 }}>✓</span>{c.t}
              </div>
            </Rise>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Choice() {
  const frame = useCurrentFrame();
  const providers = ['Moving', 'Downsizing', 'Packing', 'Estate + donation'];
  const pick = f(3.2);
  const chosen = spring({ frame: frame - pick, fps: FPS, config: { damping: 14 } });
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <Kicker n="06">Resident choice</Kicker>
      <Rise><H size={84}>Connected to providers. <Em>Free to choose.</Em></H></Rise>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginTop: 80 }}>
        {providers.map((t, i) => {
          const p = spring({ frame: frame - (10 + i * 10), fps: FPS, config: { damping: 15 } });
          const isPick = i === 1;
          return (
            <div key={t} style={{ opacity: p, transform: `translateY(${(1 - p) * 30}px) scale(${isPick ? 1 + chosen * 0.05 : 1})` }}>
              <Card style={{ minHeight: 200, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', border: isPick && chosen > 0.5 ? `3px solid ${GREEN}` : `2px solid ${LINE}` }}>
                <span style={{ fontFamily: MONO, fontSize: 18, letterSpacing: 3, color: BLUE }}>PROVIDER</span>
                <span style={{ fontSize: 38, fontWeight: 700, letterSpacing: -1 }}>{t}</span>
              </Card>
              {isPick && (
                <div style={{ marginTop: 18, opacity: chosen, fontFamily: MONO, fontSize: 20, letterSpacing: 2, color: GREEN, textTransform: 'uppercase' }}>✓ Their choice</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Coordination() {
  const frame = useCurrentFrame();
  const items = [
    { t: 'Proactive communication', d: 0 },
    { t: 'Automated coordination', d: f(1.9) },
    { t: 'Timely follow-ups', d: f(3.6) },
  ];
  const move = interpolate(frame, [f(4.5), f(6.6)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <Kicker n="07">Coordination</Kicker>
      <Rise><H size={80}>Keeping everyone <Em>moving forward.</Em></H></Rise>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40, marginTop: 90, position: 'relative' }}>
        <div style={{ position: 'absolute', top: 40, left: 40, right: 40, height: 4, background: LINE }} />
        <div style={{ position: 'absolute', top: 40, left: 40, height: 4, background: BLUE, width: `${interpolate(frame, [10, f(4.2)], [0, 92], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}%` }} />
        <div style={{ position: 'absolute', top: 28, left: `calc(${move * 92}% + 28px)`, width: 28, height: 28, borderRadius: 14, background: GREEN, opacity: move > 0 ? 1 : 0, boxShadow: `0 0 0 10px ${GREEN}33` }} />
        {items.map((s, i) => (
          <Rise key={s.t} delay={s.d}>
            <div style={{ width: 84, height: 84, borderRadius: 42, background: i === 2 ? BLUE : INK, color: '#fff', display: 'grid', placeItems: 'center', fontFamily: MONO, fontSize: 26, position: 'relative' }}>0{i + 1}</div>
            <div style={{ fontSize: 42, fontWeight: 680, marginTop: 30, maxWidth: 460, letterSpacing: -1 }}>{s.t}</div>
          </Rise>
        ))}
      </div>
    </div>
  );
}

function Faster() {
  const lines = [
    { t: 'Less waiting.', d: 0 },
    { t: 'Fewer handoffs.', d: f(1.1) },
    { t: 'More responsive service.', d: f(2.3) },
  ];
  return (
    <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 160 }}>
      <Kicker n="08">Faster</Kicker>
      {lines.map((l, i) => (
        <Rise key={l.t} delay={l.d} style={{ display: 'flex', alignItems: 'center', gap: 36, marginBottom: 26 }}>
          <span style={{ width: 78, height: 78, borderRadius: 39, background: i === 2 ? BLUE : GREEN, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 44, fontWeight: 800 }}>✓</span>
          <H size={96}>{i === 2 ? <Em>{l.t}</Em> : l.t}</H>
        </Rise>
      ))}
    </AbsoluteFill>
  );
}

function Visibility() {
  const frame = useCurrentFrame();
  const rows = [
    { n: 'Resident A', stage: 'Plan ready', pct: 40, c: BLUE },
    { n: 'Resident B', stage: 'Movers booked', pct: 70, c: BLUE },
    { n: 'Resident C', stage: 'Needs attention', pct: 35, c: RED },
    { n: 'Resident D', stage: 'Moving week', pct: 90, c: GREEN },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '640px 1fr', gap: 80, height: '100%', alignItems: 'center' }}>
      <div>
        <Kicker n="09">Visibility</Kicker>
        <Rise><H size={78}>See every move‑in. <Em>Stop chasing updates.</Em></H></Rise>
      </div>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ background: INK, color: '#fff', fontFamily: MONO, fontSize: 18, letterSpacing: 3, padding: '18px 28px', textTransform: 'uppercase', display: 'flex', justifyContent: 'space-between' }}>
          <span>Incoming residents</span><span style={{ color: '#9db4ff' }}>Illustrative</span>
        </div>
        {rows.map((r, i) => {
          const p = spring({ frame: frame - (10 + i * 14), fps: FPS, config: { damping: 16 } });
          const fill = interpolate(frame, [20 + i * 14, 70 + i * 14], [0, r.pct], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const flag = r.c === RED ? spring({ frame: frame - f(5.2), fps: FPS, config: { damping: 10 } }) : 0;
          return (
            <div key={r.n} style={{ opacity: p, display: 'grid', gridTemplateColumns: '220px 1fr 260px', alignItems: 'center', gap: 24, padding: '26px 28px', borderTop: `2px solid ${LINE}`, background: flag ? `rgba(240,68,85,${0.08 * flag})` : 'transparent' }}>
              <span style={{ fontSize: 30, fontWeight: 700 }}>{r.n}</span>
              <div style={{ height: 12, borderRadius: 6, background: LINE, overflow: 'hidden' }}><div style={{ height: '100%', width: `${fill}%`, background: r.c }} /></div>
              <span style={{ fontFamily: MONO, fontSize: 18, letterSpacing: 2, textTransform: 'uppercase', color: r.c === RED ? RED : MUTED }}>{r.stage}</span>
            </div>
          );
        })}
      </Card>
    </div>
  );
}

function Operators() {
  const frame = useCurrentFrame();
  const hub = useIn(f(0.4));
  const n = 7;
  const cx = 420;
  const cy = 400;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 840px', gap: 40, height: '100%', alignItems: 'center' }}>
      <div>
        <Kicker n="10">For operators</Kicker>
        <Rise><H size={80}>One consistent experience. <Em>Your entire portfolio.</Em></H></Rise>
      </div>
      <svg viewBox="0 0 840 800" width={840}>
        <g opacity={hub}>
          <line x1={cx} y1={70} x2={cx} y2={cy} stroke={INK} strokeWidth={4} />
          <rect x={cx - 170} y={20} width={340} height={90} rx={12} fill={INK} />
          <text x={cx} y={74} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} fill="#fff">Your organization</text>
        </g>
        {Array.from({ length: n }).map((_, i) => {
          const a = Math.PI * (0.05 + (0.9 * i) / (n - 1));
          const x = cx + Math.cos(a) * 320;
          const y = cy + Math.sin(a) * 300;
          const p = spring({ frame: frame - (f(1.2) + i * 8), fps: FPS, config: { damping: 15 } });
          const lit = frame > f(4.2) + i * 6;
          return (
            <g key={i} opacity={p}>
              <line x1={cx} y1={cy} x2={x} y2={y} stroke={BLUE} strokeWidth={3} strokeDasharray="8 8" strokeDashoffset={-frame} />
              <circle cx={x} cy={y} r={44 * p} fill={lit ? GREEN : '#fff'} stroke={lit ? GREEN : LINE} strokeWidth={4} />
              <text x={x} y={y + 8} textAnchor="middle" fontFamily={MONO} fontSize={22} fill={lit ? '#fff' : MUTED}>{String(i + 1).padStart(2, '0')}</text>
            </g>
          );
        })}
        <g transform={`translate(${cx} ${cy}) scale(${hub})`}>
          <circle r={110} fill={BLUE} />
          <circle r={130} fill="none" stroke={BLUE} strokeOpacity={0.25} strokeWidth={14} />
          <text y={-6} textAnchor="middle" fontFamily={SANS} fontWeight={760} fontSize={32} fill="#fff">Project</text>
          <text y={32} textAnchor="middle" fontFamily={SANS} fontWeight={760} fontSize={32} fill="#fff">Move In</text>
        </g>
      </svg>
    </div>
  );
}

function Complement() {
  const frame = useCurrentFrame();
  const link = interpolate(frame, [15, 45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const strike = interpolate(frame, [f(3.6), f(4.4)], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const ghost = useIn(f(2.9));
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <Kicker n="11">Your existing systems</Kicker>
      <Rise><H size={80}>Works alongside <Em>what you already use.</Em></H></Rise>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40, marginTop: 90 }}>
        <Rise delay={6}><Card style={{ fontSize: 38, fontWeight: 700, padding: '34px 40px', whiteSpace: 'nowrap' }}>Your CRM + intake</Card></Rise>
        <div style={{ width: 160, flexShrink: 0, height: 6, background: `linear-gradient(90deg, ${BLUE} ${link * 100}%, ${LINE} ${link * 100}%)`, borderRadius: 3 }} />
        <Rise delay={20}><Card style={{ fontSize: 38, fontWeight: 760, padding: '34px 40px', background: BLUE, color: '#fff', border: `2px solid ${BLUE}`, whiteSpace: 'nowrap' }}>Project Move In</Card></Rise>
        <div style={{ opacity: ghost, marginLeft: 30, position: 'relative', whiteSpace: 'nowrap', fontSize: 34, fontWeight: 600, color: MUTED, border: `2px dashed ${LINE}`, borderRadius: 10, padding: '28px 32px' }}>
          Another platform to manage
          <span style={{ position: 'absolute', left: 20, top: '50%', height: 5, width: `calc(${strike}% - 40px)`, background: RED, borderRadius: 3 }} />
        </div>
      </div>
    </div>
  );
}

function Managed() {
  const lines = [
    { t: 'We set it up.', d: 0 },
    { t: 'We manage it.', d: f(1.15) },
    { t: 'We help you scale it.', d: f(2.24) },
  ];
  return (
    <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 160 }}>
      <Kicker n="12">Done for you</Kicker>
      {lines.map((l, i) => (
        <Rise key={l.t} delay={l.d} style={{ marginBottom: 20 }}>
          <H size={120}>{i === 2 ? <Em>{l.t}</Em> : l.t}</H>
        </Rise>
      ))}
    </AbsoluteFill>
  );
}

function Benefits() {
  const items = [
    { who: 'Residents', t: 'A better experience', d: 0, c: BLUE },
    { who: 'Families', t: 'Greater peace of mind', d: f(2.16), c: GREEN },
    { who: 'Your organization', t: 'Less work, better insight', d: f(4.43), c: INK },
  ];
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <Kicker n="13">Everyone benefits</Kicker>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28, marginTop: 40 }}>
        {items.map((it) => (
          <Rise key={it.who} delay={it.d}>
            <Card style={{ minHeight: 420, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderTop: `8px solid ${it.c}` }}>
              <span style={{ fontFamily: MONO, fontSize: 20, letterSpacing: 3, color: it.c === INK ? MUTED : it.c, textTransform: 'uppercase' }}>For {it.who.toLowerCase()}</span>
              <span style={{ fontSize: 58, fontWeight: 740, letterSpacing: -2, lineHeight: 1.05 }}>{it.t}</span>
            </Card>
          </Rise>
        ))}
      </div>
    </div>
  );
}

function OneOrFifty() {
  const frame = useCurrentFrame();
  const count = Math.round(interpolate(frame, [f(0.8), f(2.6)], [1, 50], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const explore = useIn(f(2.76));
  const btn = useIn(f(4.5));
  const pulse = 1 + Math.sin(frame / 8) * 0.015 * btn;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 620px', gap: 80, height: '100%', alignItems: 'center' }}>
      <div>
        <Kicker n="14">Let’s talk</Kicker>
        <Rise><H size={84}>One community <Em>or fifty.</Em></H></Rise>
        <div style={{ opacity: explore, marginTop: 40, fontSize: 48, fontWeight: 600, letterSpacing: -1.2 }}>Let’s explore what’s possible.</div>
        <div style={{ marginTop: 60, opacity: btn, transform: `scale(${pulse})`, transformOrigin: 'left center', display: 'inline-flex', alignItems: 'center', gap: 24, background: BLUE, color: '#fff', padding: '26px 40px', borderRadius: 8, fontFamily: MONO, fontSize: 26, letterSpacing: 3, textTransform: 'uppercase', fontWeight: 700 }}>
          Schedule a 15-minute introduction <span>↗</span>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 14 }}>
        {Array.from({ length: 50 }).map((_, i) => (
          <div key={i} style={{ aspectRatio: '1', borderRadius: 8, background: i < count ? (i === 0 ? BLUE : GREEN) : '#fff', border: `2px solid ${i < count ? 'transparent' : LINE}` }} />
        ))}
      </div>
    </div>
  );
}

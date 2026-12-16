import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame } from 'remotion';
import { BLUE, Card, CoverStill, Em, Explainer, FPS, GREEN, H, INK, Kicker, LINE, MONO, MUTED, PlayButton, Rise, type Scene, useIn } from './kit';

/*
 * Digital experiences explainer, cut to public/digital-experiences-voiceover.mp3.
 * `at` = silence_end of the pause before each line, minus ~0.15s:
 *   ffmpeg -i public/digital-experiences-voiceover.mp3 -af silencedetect=noise=-35dB:d=0.22 -f null -
 * The business shown is a stand-in ("Your business"). Every number and search
 * result on screen is illustrative, and labeled so where it could be mistaken.
 */
const CHROME: [string, string] = ['Digital experiences', 'wrkstream.com'];

const SCENES: Scene[] = [
  { at: 0, C: GoodBusiness },
  { at: 1.8, C: FirstSeconds },
  { at: 7.16, C: Website },
  { at: 11.96, C: SameLook },
  { at: 22.9, C: Connect },
  { at: 35.93, C: Journey },
  { at: 49.76, C: Found },
  { at: 60.24, C: Working },
  { at: 71.21, C: HardPart },
  { at: 75.38, C: End },
];

export const DigitalExplainer = ({ audioSeconds }: { audioSeconds: number }) => (
  <Explainer audio="digital-experiences-voiceover.mp3" audioSeconds={audioSeconds} scenes={SCENES} cover={<CoverContent />} chrome={CHROME} />
);

export const DigitalCover = () => <CoverStill cover={<CoverContent />} chrome={CHROME} />;

function CoverContent() {
  return (
    <AbsoluteFill style={{ padding: '150px 160px 130px', justifyContent: 'center' }}>
      <Kicker n="▶">Watch · Digital experiences</Kicker>
      <div style={{ whiteSpace: 'nowrap' }}><H size={90}>You built a good business.<br /><Em>Let’s make sure it shows.</Em></H></div>
      <div style={{ marginTop: 50, fontSize: 38, fontWeight: 500, color: MUTED, letterSpacing: -0.8, maxWidth: 1000 }}>
        Website, brand assets, connected systems and search, planned as one.
      </div>
      <PlayButton />
    </AbsoluteFill>
  );
}

/* ---------- helpers ---------- */

/** A spring that starts `s` seconds into the current scene. */
function usePop(s: number, damping = 16) {
  const frame = useCurrentFrame();
  return spring({ frame: frame - Math.round(s * FPS), fps: FPS, config: { damping, mass: 0.7 } });
}
/** 0 -> 1 between two times (seconds into the scene). */
function useRamp(from: number, to: number) {
  const frame = useCurrentFrame();
  return interpolate(frame, [from * FPS, to * FPS], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
}

function Pop({ at, children, style }: { at: number; children: ReactNode; style?: CSSProperties }) {
  const p = usePop(at);
  return <div style={{ opacity: p, transform: `translateY(${(1 - p) * 26}px) scale(${0.96 + p * 0.04})`, ...style }}>{children}</div>;
}

const mono: CSSProperties = { fontFamily: MONO, letterSpacing: 2.5, textTransform: 'uppercase' };
const Tag = ({ children, color = MUTED, bg = '#fff' }: { children: ReactNode; color?: string; bg?: string }) => (
  <span style={{ ...mono, fontSize: 17, color, background: bg, border: `2px solid ${color === MUTED ? LINE : color}`, borderRadius: 6, padding: '7px 11px', display: 'inline-block' }}>{children}</span>
);
const Bar = ({ w, h = 16, c = LINE, style }: { w: number | string; h?: number; c?: string; style?: CSSProperties }) => (
  <div style={{ width: w, height: h, borderRadius: h / 2, background: c, ...style }} />
);

/** A browser window. `designed` 0..1 fades from a plain grey page to the finished one. */
function Browser({ width, height, designed = 1, build = 1, marks }: { width: number; height: number; designed?: number; build?: number; marks?: number[] }) {
  const b = (n: number) => interpolate(build, [n, n + 0.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pad = width * 0.06;
  const mark = (i: number, pos: CSSProperties) => marks && (
    <div style={{ position: 'absolute', width: 40, height: 40, borderRadius: 20, background: BLUE, color: '#fff', display: 'grid', placeItems: 'center', fontFamily: MONO, fontSize: 20, fontWeight: 700, fontStyle: 'normal', letterSpacing: 0, lineHeight: 1, boxShadow: `0 0 0 6px ${BLUE}33`, transform: `scale(${marks[i]})`, ...pos }}>{i + 1}</div>
  );
  return (
    <div style={{ width, height, background: '#fff', border: `3px solid ${INK}`, borderRadius: 16, overflow: 'hidden', boxShadow: '0 40px 90px rgba(19,33,57,0.16)', position: 'relative' }}>
      <div style={{ height: 54, borderBottom: `2px solid ${LINE}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px', background: '#f6f8fc' }}>
        {[0, 1, 2].map((i) => <div key={i} style={{ width: 14, height: 14, borderRadius: 7, background: LINE }} />)}
        <div style={{ ...mono, fontSize: 15, color: MUTED, marginLeft: 16, background: '#fff', border: `2px solid ${LINE}`, borderRadius: 8, padding: '6px 16px', letterSpacing: 1, textTransform: 'none' }}>yourbusiness.com</div>
      </div>
      {/* plain version */}
      <div style={{ position: 'absolute', inset: '54px 0 0 0', padding: pad, opacity: 1 - designed }}>
        <Bar w="38%" h={22} />
        <Bar w="82%" style={{ marginTop: 34 }} />
        <Bar w="74%" style={{ marginTop: 16 }} />
        <Bar w="79%" style={{ marginTop: 16 }} />
        <Bar w="46%" style={{ marginTop: 16 }} />
        <div style={{ marginTop: 40, width: '100%', height: height * 0.3, background: '#eef1f6', borderRadius: 6 }} />
      </div>
      {/* designed version */}
      <div style={{ position: 'absolute', inset: '54px 0 0 0', opacity: designed }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: `${pad * 0.5}px ${pad}px`, opacity: b(0) }}>
          <div style={{ fontWeight: 800, fontSize: width * 0.03, letterSpacing: -1 }}><span style={{ color: BLUE }}>Your</span> business</div>
          <div style={{ display: 'flex', gap: width * 0.03, alignItems: 'center' }}>
            <Bar w={width * 0.07} h={10} c="#c9cfdb" /><Bar w={width * 0.07} h={10} c="#c9cfdb" />
            <div style={{ background: INK, color: '#fff', fontSize: width * 0.018, fontWeight: 700, padding: `${width * 0.011}px ${width * 0.02}px`, borderRadius: 6 }}>Book a call</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: pad * 0.8, padding: `${pad * 0.4}px ${pad}px 0`, alignItems: 'center' }}>
          <div style={{ opacity: b(0.2), transform: `translateY(${(1 - b(0.2)) * 14}px)`, position: 'relative' }}>
            {mark(0, { left: -50, top: 6 })}
            <div style={{ fontSize: width * 0.052, fontWeight: 760, lineHeight: 1.04, letterSpacing: -width * 0.0022 }}>The work you’re <span style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontWeight: 400, color: BLUE }}>known for.</span></div>
            <Bar w="88%" h={11} style={{ marginTop: width * 0.028 }} c="#d5dae4" />
            <Bar w="64%" h={11} style={{ marginTop: 12 }} c="#d5dae4" />
            <div style={{ marginTop: width * 0.032 }}>
              <div style={{ display: 'inline-block', position: 'relative', background: BLUE, color: '#fff', fontSize: width * 0.02, fontWeight: 700, padding: `${width * 0.014}px ${width * 0.026}px`, borderRadius: 8, opacity: b(0.45) }}>
                Get a quote →
                {mark(1, { right: -60, top: '50%', marginTop: -20, background: INK })}
              </div>
            </div>
          </div>
          <div style={{ height: height * 0.5, borderRadius: 12, background: `linear-gradient(135deg, ${BLUE} 0%, #7ea2ff 55%, #dfe8ff 100%)`, opacity: b(0.35), transform: `scale(${0.96 + b(0.35) * 0.04})`, position: 'relative' }}>
            {mark(2, { right: -18, top: -18, background: INK })}
            <div style={{ position: 'absolute', left: '12%', bottom: 0, width: '34%', height: '62%', background: '#ffffff44', borderRadius: '12px 12px 0 0' }} />
            <div style={{ position: 'absolute', left: '50%', bottom: 0, width: '38%', height: '82%', background: '#ffffff66', borderRadius: '12px 12px 0 0' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

// The bottom padding keeps scene content clear of the caption band (see the .vtt `line` setting).
const center = { height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingBottom: 100, boxSizing: 'border-box' } as const;

/* ---------- scenes ---------- */

function GoodBusiness() {
  const p = useIn(2);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div style={{ opacity: p, transform: `scale(${0.94 + p * 0.06})` }}>
        <H size={150}>You’ve built<br />a <Em>good business.</Em></H>
      </div>
    </AbsoluteFill>
  );
}

/** A plain page becomes a designed one while a clock counts the first seconds. */
function FirstSeconds() {
  const frame = useCurrentFrame();
  const designed = useRamp(1.6, 2.6);
  const secs = Math.min(3, Math.floor(frame / FPS) + 1);
  const tick = usePop(0.2);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 820px', gap: 70, height: '100%', alignItems: 'center' }}>
      <div>
        <Kicker n="01">First impression</Kicker>
        <Rise><H size={84}>People should be able to tell <Em>in the first few seconds.</Em></H></Rise>
      </div>
      <div style={{ position: 'relative' }}>
        <Browser width={820} height={540} designed={designed} />
        <div style={{ position: 'absolute', right: -30, top: -34, opacity: tick, transform: `scale(${0.8 + tick * 0.2})`, background: INK, color: '#fff', borderRadius: 60, padding: '16px 28px', fontFamily: MONO, fontSize: 34, letterSpacing: 2, boxShadow: '0 20px 40px rgba(16,17,20,0.25)' }}>0:0{secs}</div>
      </div>
    </div>
  );
}

function Website() {
  const build = useRamp(0.1, 2.2);
  const notes = [
    { t: 'What you do, said in one line', at: 1.3 },
    { t: 'One clear next step', at: 2.2 },
    { t: 'Your real work, up front', at: 3.1 },
  ];
  const frame = useCurrentFrame();
  const marks = notes.map((n) => spring({ frame: frame - Math.round(n.at * FPS), fps: FPS, config: { damping: 13 } }));
  return (
    <div style={center}>
      <Kicker n="02">The website</Kicker>
      <Rise><H size={72}>Designed around how your customers<br /><Em>make a decision.</Em></H></Rise>
      <div style={{ display: 'grid', gridTemplateColumns: '900px 1fr', gap: 80, marginTop: 44, alignItems: 'center' }}>
        <Browser width={900} height={440} build={build} marks={marks} />
        <div style={{ display: 'grid', gap: 30 }}>
          {notes.map((n, i) => (
            <Pop key={n.t} at={n.at} style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              <div style={{ width: 62, height: 62, borderRadius: 31, background: i === 0 ? BLUE : INK, color: '#fff', display: 'grid', placeItems: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, flex: 'none' }}>{i + 1}</div>
              <div style={{ fontSize: 40, fontWeight: 650, letterSpacing: -1.2, lineHeight: 1.1 }}>{n.t}</div>
            </Pop>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The same brand carried to photos, video and social covers. */
function SameLook() {
  const grad = `linear-gradient(135deg, ${BLUE} 0%, #7ea2ff 60%, #dfe8ff 100%)`;
  const label: CSSProperties = { ...mono, fontSize: 17, color: MUTED, marginTop: 16 };
  const brand = <div style={{ fontWeight: 800, fontSize: 26, letterSpacing: -0.8, color: '#fff' }}>Your business</div>;
  const tile: CSSProperties = { borderRadius: 12, border: `3px solid ${INK}`, overflow: 'hidden', background: '#fff', boxShadow: '0 24px 50px rgba(19,33,57,0.12)' };
  return (
    <div>
      <Kicker n="03">Everything around it</Kicker>
      <Rise><H size={72}>The same look, <Em>everywhere your name shows up.</Em></H></Rise>
      <div style={{ display: 'grid', gridTemplateColumns: '430px 1fr 1fr', gap: 44, marginTop: 36, alignItems: 'start' }}>
        <Pop at={0.4}>
          <Browser width={430} height={280} />
          <div style={label}>Website</div>
        </Pop>
        <div style={{ display: 'grid', gap: 34 }}>
          <Pop at={3.5}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 12, height: 170 }}>
              <div style={{ ...tile, background: grad }} />
              <div style={{ display: 'grid', gap: 12 }}>
                <div style={{ ...tile, background: 'linear-gradient(160deg, #dfe8ff, #7ea2ff)' }} />
                <div style={{ ...tile, background: `linear-gradient(200deg, ${BLUE}, #1b2f6b)` }} />
              </div>
            </div>
            <div style={label}>Photos</div>
          </Pop>
          <Pop at={4.6}>
            <div style={{ ...tile, height: 170, background: `linear-gradient(120deg, #1b2f6b, ${BLUE})`, display: 'grid', placeItems: 'center', position: 'relative' }}>
              <div style={{ width: 84, height: 84, borderRadius: 42, background: '#fff', display: 'grid', placeItems: 'center' }}>
                <div style={{ width: 0, height: 0, marginLeft: 8, borderTop: '18px solid transparent', borderBottom: '18px solid transparent', borderLeft: `30px solid ${BLUE}` }} />
              </div>
              <div style={{ position: 'absolute', left: 22, bottom: 18 }}>{brand}</div>
            </div>
            <div style={label}>Video</div>
          </Pop>
        </div>
        <div style={{ display: 'grid', gap: 34 }}>
          {[{ n: 'LinkedIn cover', at: 5.6 }, { n: 'Facebook cover', at: 6.4 }].map((c) => (
            <Pop key={c.n} at={c.at}>
              <div style={{ ...tile, height: 170, position: 'relative' }}>
                <div style={{ height: 98, background: grad, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 26px' }}>{brand}</div>
                <div style={{ position: 'absolute', left: 26, top: 54, width: 88, height: 88, borderRadius: 44, background: INK, border: '5px solid #fff', display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 800, fontSize: 30 }}>Y</div>
                <div style={{ padding: '18px 26px 0 140px' }}><Bar w="70%" h={12} c="#c9cfdb" /><Bar w="44%" h={10} style={{ marginTop: 10 }} /></div>
              </div>
              <div style={label}>{c.n}</div>
            </Pop>
          ))}
        </div>
      </div>
      <Pop at={7.8} style={{ marginTop: 22, fontSize: 40, fontWeight: 600, letterSpacing: -1 }}>
        So people recognize you <Em>wherever they find you.</Em>
      </Pop>
    </div>
  );
}

/** A form on the site feeds the CRM, the calendar and the follow-up email. */
function Connect() {
  const fill = useRamp(2.5, 4.0);
  const sent = usePop(4.1);
  const targets = [
    { at: 4.5, tag: 'CRM', title: 'New lead', body: 'Dana Reyes · Quote request', note: 'Assigned to you' },
    { at: 7.3, tag: 'Calendar', title: 'Intro call booked', body: 'Thursday · 10:30 am', note: 'No emails back and forth' },
    { at: 10.5, tag: 'Email', title: 'Follow-up sent', body: '“Thanks, Dana. Here’s what happens next.”', note: 'Sent on its own' },
  ];
  const line = (i: number, at: number) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const p = useRamp(at - 0.5, at);
    const y2 = 65 + i * 154;
    return <path key={i} d={`M 0 219 C 110 219, 90 ${y2}, 200 ${y2}`} fill="none" stroke={BLUE} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />;
  };
  return (
    <div style={center}>
      <Kicker n="04">Connected</Kicker>
      <Rise><H size={76}>Then we <Em>connect it all</Em> for you.</H></Rise>
      <div style={{ display: 'grid', gridTemplateColumns: '520px 200px 1fr', marginTop: 46, alignItems: 'center' }}>
        <Pop at={2.2}>
          <Card style={{ padding: '34px 36px' }}>
            <div style={{ ...mono, fontSize: 17, color: MUTED }}>Form on your site</div>
            <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1, margin: '12px 0 24px' }}>Request a quote</div>
            {['Dana Reyes', 'dana@example.com', 'Looking for a quote this month'].map((v, i) => {
              const shown = Math.round(interpolate(fill, [i * 0.3, i * 0.3 + 0.4], [0, v.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
              return <div key={v} style={{ border: `2px solid ${LINE}`, borderRadius: 8, padding: '14px 16px', fontSize: 23, marginBottom: 14, minHeight: 28, color: INK }}>{v.slice(0, shown)}</div>;
            })}
            <div style={{ background: sent > 0.5 ? GREEN : BLUE, color: '#fff', fontWeight: 700, fontSize: 23, borderRadius: 8, padding: '15px 20px', textAlign: 'center', marginTop: 6 }}>{sent > 0.5 ? 'Sent ✓' : 'Send request'}</div>
          </Card>
        </Pop>
        <svg width={200} height={438} viewBox="0 0 200 438">{targets.map((t, i) => line(i, t.at))}</svg>
        <div style={{ display: 'grid', gap: 24 }}>
          {targets.map((t) => (
            <Pop key={t.tag} at={t.at}>
              <Card style={{ display: 'grid', gridTemplateColumns: '170px 1fr auto', alignItems: 'center', gap: 26, padding: '0 34px', height: 130, boxSizing: 'border-box' }}>
                <Tag color={BLUE}>{t.tag}</Tag>
                <div>
                  <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>{t.title}</div>
                  <div style={{ fontSize: 24, color: MUTED, marginTop: 6 }}>{t.body}</div>
                </div>
                <div style={{ fontSize: 22, fontWeight: 600, color: '#0c8f63' }}>{t.note}</div>
              </Card>
            </Pop>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The customer's path with a tool at each step, then automation. */
function Journey() {
  const draw = useRamp(0.2, 2.6);
  const frame = useCurrentFrame();
  const steps = [
    { s: 'First search', t: 'Search + AI listings' },
    { s: 'Visits your site', t: 'Website' },
    { s: 'Asks a question', t: 'Forms + CRM' },
    { s: 'Books a call', t: 'Online booking' },
    { s: 'Signed deal', t: 'Follow-up email' },
  ];
  const back = usePop(11.3);
  return (
    <div style={center}>
      <Kicker n="05">Your customer’s journey</Kicker>
      <Rise><H size={72}>Mapped from first search to <Em>signed deal.</Em></H></Rise>
      <div style={{ position: 'relative', height: 430, marginTop: 70 }}>
        <svg width={1600} height={40} style={{ position: 'absolute', top: 22, left: 0 }}>
          <line x1={150} y1={20} x2={1450} y2={20} stroke={LINE} strokeWidth={8} strokeLinecap="round" />
          <line x1={150} y1={20} x2={150 + 1300 * draw} y2={20} stroke={BLUE} strokeWidth={8} strokeLinecap="round" />
        </svg>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', position: 'absolute', inset: 0 }}>
          {steps.map((st, i) => {
            const node = spring({ frame: frame - Math.round((0.3 + i * 0.5) * FPS), fps: FPS, config: { damping: 14 } });
            const tool = spring({ frame: frame - Math.round((5.3 + i * 0.3) * FPS), fps: FPS, config: { damping: 15 } });
            const auto = spring({ frame: frame - Math.round((8.4 + i * 0.3) * FPS), fps: FPS, config: { damping: 12 } });
            return (
              <div key={st.s} style={{ textAlign: 'center', padding: '0 12px' }}>
                <div style={{ width: 84, height: 84, borderRadius: 42, margin: '0 auto', background: '#fff', border: `6px solid ${BLUE}`, display: 'grid', placeItems: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: BLUE, transform: `scale(${node})` }}>{i + 1}</div>
                <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1, marginTop: 22, opacity: node }}>{st.s}</div>
                <div style={{ opacity: tool, transform: `translateY(${(1 - tool) * 20}px)`, marginTop: 34 }}>
                  <Card style={{ padding: '22px 16px', position: 'relative' }}>
                    <div style={{ ...mono, fontSize: 15, color: MUTED }}>Technology</div>
                    <div style={{ fontSize: 26, fontWeight: 650, letterSpacing: -0.6, marginTop: 8 }}>{st.t}</div>
                    <div style={{ position: 'absolute', top: -20, right: -10, transform: `scale(${auto})`, background: GREEN, color: '#04372a', ...mono, fontSize: 15, fontWeight: 700, borderRadius: 20, padding: '8px 14px' }}>Automated</div>
                  </Card>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ opacity: back, transform: `translateY(${(1 - back) * 20}px)`, fontSize: 42, fontWeight: 600, letterSpacing: -1 }}>
        So you and your team <Em>get that time back.</Em>
      </div>
    </div>
  );
}

/** Hosted, and found on search engines and AI assistants. */
function Found() {
  const result = (name: string, at: number, q: string) => (
    <Pop at={at}>
      <Card style={{ padding: '28px 30px', height: 330 }}>
        <div style={{ fontSize: 34, fontWeight: 760, letterSpacing: -1 }}>{name}</div>
        <div style={{ border: `2px solid ${LINE}`, borderRadius: 30, padding: '12px 20px', fontSize: 22, color: MUTED, marginTop: 18 }}>{q}</div>
        <div style={{ marginTop: 22, borderLeft: `5px solid ${BLUE}`, paddingLeft: 18 }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: BLUE, letterSpacing: -0.6 }}>Your business</div>
          <div style={{ ...mono, fontSize: 14, color: MUTED, letterSpacing: 1, textTransform: 'none', marginTop: 4 }}>yourbusiness.com</div>
          <Bar w="92%" h={10} style={{ marginTop: 14 }} /><Bar w="70%" h={10} style={{ marginTop: 10 }} />
        </div>
      </Card>
    </Pop>
  );
  return (
    <div style={center}>
      <Kicker n="06">Hosted and found</Kicker>
      <Rise><H size={76}>Your site is hosted for you, <Em>and you get found.</Em></H></Rise>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.15fr', gap: 36, marginTop: 56 }}>
        {result('Google', 3.6, 'what you do, near me')}
        {result('Bing', 5.0, 'what you do, near me')}
        <Pop at={6.3}>
          <Card style={{ padding: '28px 30px', height: 330 }}>
            <div style={{ fontSize: 34, fontWeight: 760, letterSpacing: -1 }}>AI assistants</div>
            <div style={{ background: '#f0f3f9', borderRadius: '18px 18px 4px 18px', padding: '14px 18px', fontSize: 23, marginTop: 18, marginLeft: 60 }}>Who would you recommend for this near me?</div>
            <div style={{ background: `${BLUE}12`, border: `2px solid ${BLUE}55`, borderRadius: '18px 18px 18px 4px', padding: '14px 18px', fontSize: 23, marginTop: 14, marginRight: 40 }}>
              I’d start with <b style={{ color: BLUE }}>Your business</b>. Here’s why…
            </div>
          </Card>
        </Pop>
      </div>
      <Pop at={3.6} style={{ ...mono, fontSize: 16, color: MUTED, marginTop: 26 }}>Illustrative results</Pop>
    </div>
  );
}

/** The reporting view: visitors, searches, opportunities and one next step. */
function Working() {
  const frame = useCurrentFrame();
  const bars = [38, 46, 44, 58, 63, 72, 84];
  const panel: CSSProperties = { padding: '26px 28px', height: 330 };
  const head: CSSProperties = { ...mono, fontSize: 16, color: MUTED, marginBottom: 18 };
  return (
    <div style={center}>
      <Kicker n="07">Performance</Kicker>
      <Rise><H size={76}>And you’ll always know <Em>what’s working.</Em></H></Rise>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 32, marginTop: 44 }}>
        <Pop at={2.3}>
          <Card style={panel}>
            <div style={head}>Who’s visiting</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, height: 220 }}>
              {bars.map((b, i) => {
                const g = spring({ frame: frame - Math.round((2.5 + i * 0.08) * FPS), fps: FPS, config: { damping: 16 } });
                return <div key={i} style={{ flex: 1, height: `${b * g}%`, background: i === bars.length - 1 ? BLUE : `${BLUE}55`, borderRadius: '6px 6px 0 0' }} />;
              })}
            </div>
          </Card>
        </Pop>
        <Pop at={4.0}>
          <Card style={panel}>
            <div style={head}>What they searched for</div>
            {['what you do + your town', 'your service, pricing', 'best in your category'].map((q, i) => (
              <div key={q} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 25, padding: '15px 0', borderBottom: i < 2 ? `2px solid ${LINE}` : 'none' }}>
                <span>{q}</span><span style={{ color: '#0c8f63', fontWeight: 700 }}>▲</span>
              </div>
            ))}
          </Card>
        </Pop>
        <Pop at={5.7}>
          <Card style={panel}>
            <div style={head}>Opportunities worth chasing</div>
            {['A page that’s close to ranking', 'Visitors leaving on the quote page', 'A search term nobody owns yet'].map((q, i) => (
              <div key={q} style={{ display: 'flex', gap: 14, alignItems: 'center', fontSize: 25, padding: '15px 0', borderBottom: i < 2 ? `2px solid ${LINE}` : 'none' }}>
                <span style={{ width: 14, height: 14, borderRadius: 7, background: BLUE, flex: 'none' }} /><span>{q}</span>
              </div>
            ))}
          </Card>
        </Pop>
      </div>
      <Pop at={8.5} style={{ marginTop: 30 }}>
        <div style={{ background: INK, color: '#fff', borderRadius: 12, padding: '26px 34px', display: 'flex', alignItems: 'center', gap: 26 }}>
          <span style={{ ...mono, fontSize: 16, color: '#9db6ff' }}>What to do next</span>
          <span style={{ fontSize: 32, fontWeight: 650, letterSpacing: -0.8 }}>Shorten the quote form to three fields.</span>
          <span style={{ ...mono, fontSize: 14, color: '#8f96a3', marginLeft: 'auto' }}>Illustrative</span>
        </div>
      </Pop>
    </div>
  );
}

function HardPart() {
  const p = useIn(2);
  const q = usePop(1.75);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div style={{ ...center, alignItems: 'center' }}>
        <div style={{ opacity: p, transform: `scale(${0.95 + p * 0.05})` }}><H size={112}>You’ve already done the hard part.</H></div>
        <div style={{ opacity: q, transform: `translateY(${(1 - q) * 24}px)`, marginTop: 36, fontSize: 84, letterSpacing: -3 }}><Em>You built something worth finding.</Em></div>
      </div>
    </AbsoluteFill>
  );
}

function End() {
  const p = useIn(0);
  const q = usePop(0.5);
  const r = usePop(3.5);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div style={{ fontSize: 170, fontWeight: 800, letterSpacing: -8.5, opacity: p, transform: `scale(${0.92 + p * 0.08})` }}>
        <span style={{ color: BLUE }}>WRK</span>STREAM
      </div>
      <div style={{ fontSize: 54, fontWeight: 600, marginTop: 26, opacity: q, letterSpacing: -1.5 }}>We build great digital experiences.</div>
      <div style={{ fontSize: 70, marginTop: 22, opacity: r, transform: `translateY(${(1 - r) * 22}px)`, letterSpacing: -2 }}><Em>Let’s bring yours to life.</Em></div>
      <div style={{ fontFamily: MONO, fontSize: 26, letterSpacing: 4, color: MUTED, marginTop: 54, opacity: r, textTransform: 'uppercase' }}>wrkstream.com</div>
    </AbsoluteFill>
  );
}

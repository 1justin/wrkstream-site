import { BOOKING, MOVE_IN_VIDEO, SITE_URL } from '../config';
import { BookLink, ClosingCta, JsonLd, Label, ORG_ID, SolutionsNav, breadcrumbs } from '../components/chrome';
import Ecosystem from '../components/Ecosystem';
import Icon, { type IconName } from '../components/Icon';
import SectionView from '../components/SectionView';
import VideoSlot from '../components/VideoSlot';
import s from '../solutions.module.css';
import x from '../industry.module.css';

/*
 * Senior living: "Project Move In", an intelligent, managed resident
 * relocation solution for single communities and multi-community operators.
 * Primary audience: operator leadership (CEO, COO, VP Ops, VP Sales).
 * Goal: an introductory conversation and enterprise design partners.
 *
 * Copy rules: unbuilt functionality is described as intended. No statistics,
 * testimonials, deployments, pricing, provider-coverage or verified
 * integration claims. WelcomeHome is named only as an example CRM. Commercial
 * terms are set in discovery. Residents keep provider choice and any referral
 * relationship is disclosed.
 */

const PATH = '/solutions/senior-living';
const TITLE = 'Senior Living Resident Move-in & Relocation Management | WRKSTREAM';
const DESCRIPTION =
  'Project Move In is an intelligent, managed resident relocation solution for senior living communities and multi-community operators: a consistent move-in experience, centralized visibility and less administrative work.';
const BOOK = BOOKING.seniorLiving;
const CTA = 'Schedule a 15-Minute Introduction';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, images: [{ url: '/og.jpg', width: 1731, height: 909, alt: 'WRKSTREAM' }] },
  twitter: { card: 'summary_large_image' as const, title: TITLE, description: DESCRIPTION, images: ['/og.jpg'] },
};

const OUTCOMES: { icon: IconName; title: string; body: string }[] = [
  { icon: 'layers', title: 'Portfolio-wide consistency', body: 'One move-in standard every community can follow, adapted to how each one operates.' },
  { icon: 'eye', title: 'Centralized visibility', body: 'See where incoming residents stand, at one community or across the portfolio.' },
  { icon: 'spark', title: 'Intelligent automation', body: 'Reminders, matching and follow-up run in the background, so people focus on people.' },
  { icon: 'clock', title: 'Faster responsiveness', body: 'Less waiting on callbacks and fewer handoffs between residents, families, staff and providers.' },
];

const DIFF: [manual: string, smarter: string][] = [
  ['Residents and families wait on callbacks to learn what happens next.', 'Next steps, reminders and updates go out automatically, at the right time.'],
  ['Staff coordinate movers, downsizers and timelines by phone and email.', 'Coordination and follow-up are handled for your team, with people stepping in on exceptions.'],
  ['The experience depends on which community, and who has time that week.', 'Every resident gets a personal plan built on the same standard, at every community.'],
  ['Progress lives in inboxes, spreadsheets and memory.', 'Progress is visible in one place, to the community and to leadership.'],
  ['Provider options are whoever the team happens to know.', 'Residents see relevant options and always choose who they work with.'],
];

const PORTFOLIO = [
  ['One standard, locally adapted', 'A consistent move-in playbook, configured for each community’s team, timelines and residents.'],
  ['A portfolio view', 'Intended reporting shows move-in progress and bottlenecks by community, region or portfolio.'],
  ['Roll out at your pace', 'Start with one community or a handful, then extend what works across the portfolio.'],
  ['One partner to manage', 'WRKSTREAM handles setup, operations and support, so communities aren’t each building their own process.'],
];

const ROADMAP = [
  { t: 'Discover', d: 'Understand your move-in process, systems, goals and the communities in scope.' },
  { t: 'Design', d: 'Map the resident journey, handoffs, provider categories and the visibility leadership needs.' },
  { t: 'Launch', d: 'Go live with one or a few communities, learn what works and refine it together.' },
  { t: 'Scale', d: 'Extend a proven playbook to more communities, configured for each one.' },
  { t: 'Optimize', d: 'Improve automation, responsiveness and reporting as we learn across the portfolio.' },
];

const BEYOND = ['Sales + CRM workflows', 'Resident and family communication', 'Operational reporting', 'Process automation', 'AI strategy and enablement', 'Technology roadmaps'];

const STEPS = [
  { title: 'Introduce your resident', body: 'Your team starts a handoff through an agreed intake process, which can connect to your existing CRM.' },
  { title: 'Personalize the transition', body: 'We capture each resident’s needs, preferences, timing and service requirements to create a move-in plan.' },
  { title: 'Connect and coordinate', body: 'Residents connect with appropriate providers, and we coordinate next steps and follow up on anything outstanding.' },
  { title: 'Stay informed', body: 'Your staff see progress, upcoming milestones and anything that needs attention.' },
];

const SERVICES: { icon: IconName; title: string; body: string }[] = [
  { icon: 'truck', title: 'Moving services', body: 'Local and long-distance relocation.' },
  { icon: 'shrink', title: 'Downsizing and organizing', body: 'Preparing for a smaller living space.' },
  { icon: 'box', title: 'Packing and unpacking', body: 'Simplifying the physical transition.' },
  { icon: 'gift', title: 'Estate and donation services', body: 'Finding new homes for belongings.' },
  { icon: 'home', title: 'Home sale preparation', body: 'Connecting residents with appropriate resources and professionals, where permitted.' },
  { icon: 'key', title: 'Move-in preparation', body: 'Helping residents settle into their new home.' },
];

const FAQ = [
  ['Do we need to change our CRM or add a new system?', 'No. Project Move In is designed to work alongside the CRM and processes you already use. Resident handoffs can start with a simple form or email, and we explore a connection to your CRM where your vendor allows it.'],
  ['Who runs it day to day?', 'We do. We configure the workflow around each community and manage it. Automation is intended to support intake, reminders, matching, follow-up and escalation, and our team handles exceptions, so your staff aren’t administering another platform.'],
  ['Do residents have to use your providers?', 'No. Residents always choose their own providers. Where a participating provider pays a referral fee, that relationship is disclosed to the resident, and it doesn’t decide which providers we suggest.'],
  ['How is it paid for?', 'Commercial terms are shaped together during discovery, based on the number of communities, scope and goals. Service provider partnerships are part of the intended model, and any referral relationship is disclosed to residents.'],
  ['Is this for single communities or large operators?', 'Both. Project Move In is designed to support an individual community and to scale across a multi-community portfolio with a consistent standard and centralized visibility.'],
  ['Is Project Move In a finished product?', 'Project Move In is delivered as a managed service and is being shaped with a small number of early partners. Some capabilities described here, such as deeper automation and portfolio reporting, are intended capabilities we’ll prioritize with them.'],
  ['Can we talk about more than move-ins?', 'Yes. Many conversations start with relocation and turn into broader operational and technology questions. We’re glad to explore those too.'],
  ['What resident information do you handle?', 'Only what’s needed to plan and coordinate a move, as agreed with your community before anything starts. Please don’t share resident personal or health information through this website.'],
];

function Timeline() {
  const steps: { t: string; d: string; state: 'done' | 'now' | 'next' | 'home' }[] = [
    { t: 'Deposit received', d: 'Resident introduced by your team', state: 'done' },
    { t: 'Move-in plan created', d: 'Needs, timing and preferences', state: 'done' },
    { t: 'Providers connected', d: 'Moving, downsizing, packing', state: 'now' },
    { t: 'Moving week', d: 'Coordinated and confirmed', state: 'next' },
    { t: 'Welcome home', d: 'Settled in, on schedule', state: 'home' },
  ];
  return (
    <aside className={x.timeline} aria-label="Illustrative move-in journey">
      <div className={x.timelineTop}><span>Move-in journey</span><b>Illustrative</b></div>
      <ol>
        {steps.map((st) => (
          <li key={st.t}>
            <span className={`${x.dot} ${st.state === 'done' ? x.dotDone : ''} ${st.state === 'home' ? x.dotHome : ''}`} aria-hidden="true">
              {st.state === 'done' ? '✓' : st.state === 'home' ? <Icon name="home" size={16} /> : st.state === 'now' ? '•' : ''}
            </span>
            <div>
              <b>{st.t}{st.state === 'now' && <span className={s.srOnly}> (in progress)</span>}</b>
              <small>{st.d}</small>
            </div>
          </li>
        ))}
      </ol>
      <p className={x.timelineFoot}>Your team can see where every incoming resident stands, without chasing updates.</p>
    </aside>
  );
}

/** Conceptual hub-and-spoke: operator -> Project Move In -> communities. */
function PortfolioHub() {
  const hub = { x: 280, y: 255 };
  const communities = [
    { x: 68, y: 255 }, { x: 104, y: 392 }, { x: 222, y: 458 },
    { x: 338, y: 458 }, { x: 456, y: 392 }, { x: 492, y: 255 },
  ];
  return (
    <svg className={x.hub} viewBox="0 0 560 530" role="img" aria-hidden="true">
      <line className={x.hubTrunk} x1={hub.x} y1={84} x2={hub.x} y2={hub.y - 96} />
      <text className={x.hubTag} x={hub.x - 14} y={136} textAnchor="end">↑ PORTFOLIO VISIBILITY</text>
      <text className={x.hubTag} x={hub.x + 14} y={136}>STANDARDS + PLAYBOOK ↓</text>
      {communities.map((c, i) => (
        <line key={i} className={x.hubSpoke} x1={hub.x} y1={hub.y} x2={c.x} y2={c.y} />
      ))}
      <rect x={140} y={18} width={280} height={66} rx={10} fill="#fff" />
      <text x={280} y={48} textAnchor="middle" fontWeight={720} fontSize={19} fill="#101114">Your organization</text>
      <text x={280} y={68} textAnchor="middle" fontSize={12} fill="#68707c" style={{ fontFamily: 'var(--mono)', letterSpacing: '0.1em' }}>SENIOR LIVING OPERATOR</text>
      <circle cx={hub.x} cy={hub.y} r={96} fill="none" stroke="#326bff" strokeOpacity={0.3} strokeWidth={14} />
      <circle cx={hub.x} cy={hub.y} r={82} fill="#326bff" />
      <text x={hub.x} y={hub.y - 4} textAnchor="middle" fontWeight={760} fontSize={22} fill="#fff">Project</text>
      <text x={hub.x} y={hub.y + 22} textAnchor="middle" fontWeight={760} fontSize={22} fill="#fff">Move In</text>
      <text x={hub.x} y={hub.y + 46} textAnchor="middle" fontSize={10} fill="#dce5ff" style={{ fontFamily: 'var(--mono)', letterSpacing: '0.12em' }}>BY WRKSTREAM</text>
      {communities.map((c, i) => (
        <g key={i} className={x.hubCommunity}>
          <rect x={c.x - 56} y={c.y - 27} width={112} height={54} rx={8} />
          <text className={x.hubIdx} x={c.x} y={c.y - 6} textAnchor="middle">{String(i + 1).padStart(2, '0')}</text>
          <text x={c.x} y={c.y + 15} textAnchor="middle">Community</text>
        </g>
      ))}
      <text className={x.hubMore} x={280} y={522} textAnchor="middle">ONE COMMUNITY OR FIFTY</text>
    </svg>
  );
}

export default function SeniorLivingPage() {
  const jsonLd = [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${PATH}#service`,
      name: 'Project Move In: resident move-in and relocation management',
      serviceType: 'Intelligent, managed resident relocation for senior living communities and multi-community operators',
      description: DESCRIPTION,
      url: `${SITE_URL}${PATH}`,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: { '@type': 'BusinessAudience', audienceType: 'Senior living operators and communities: independent living, assisted living, continuing care and life plan communities' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    breadcrumbs([['Home', '/'], ['Solutions', '/solutions'], ['Senior living', PATH]]),
  ];

  return (
    <main className={s.page}>
      <SolutionsNav href={BOOK} cta="senior-nav" ctaLabel="Book a call" />

      {/* A. Hero */}
      <header className={s.hero}>
        <div className={s.meta}><span>Project Move In / Intelligent, managed resident relocation</span><span>For senior living operators + communities</span></div>
        <div className={s.heroGrid}>
          <div>
            <h1 className={x.heroTitle}>A better move‑in experience.<br /><em>At every community.</em></h1>
            <p className={s.lead}>Project Move In is an intelligent, managed relocation solution that connects incoming residents, families, community teams and service providers, at one community or across your entire portfolio.</p>
            <div className={s.ctaRow}>
              <BookLink href={BOOK} cta="senior-hero">{CTA}</BookLink>
              <a className={s.btnGhost} href="#video">Watch the overview ↓</a>
            </div>
            <p className={s.heroNote}>We set it up · We manage it · We help you scale it</p>
          </div>
          <Timeline />
        </div>
      </header>

      {/* Video */}
      {(MOVE_IN_VIDEO.src || process.env.NODE_ENV !== 'production') && (
        <SectionView name="senior-video" className={`${s.section} ${s.videoSection}`} id="video" aria-labelledby="video-title">
          <Label>Watch / {MOVE_IN_VIDEO.length}</Label>
          <div className={s.head}>
            <h2 id="video-title">See what a better move‑in <em>looks like.</em></h2>
            <p className={s.body}>A short overview of how Project Move In supports residents, families and your team, from the first handoff to move-in day.</p>
          </div>
          <VideoSlot
            event="Senior living video played"
            src={MOVE_IN_VIDEO.src}
            poster={MOVE_IN_VIDEO.poster}
            captions={MOVE_IN_VIDEO.captions}
            length={MOVE_IN_VIDEO.length}
            title="Project Move In by WRKSTREAM"
            placeholder={process.env.NODE_ENV !== 'production'}
          />
        </SectionView>
      )}

      {/* B. Four outcomes */}
      <section className={`${s.section} ${s.soft}`} aria-labelledby="outcomes-title">
        <Label n="01">What changes</Label>
        <h2 id="outcomes-title" className={s.srOnly}>Intended benefits</h2>
        <div className={x.outcomes}>
          {OUTCOMES.map((o) => (
            <article key={o.title} className={x.iconCard}>
              <span className={x.iconBadge}><Icon name={o.icon} /></span>
              <h3>{o.title}</h3>
              <p>{o.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* C. The problem */}
      <section className={s.section}>
        <Label n="02">The problem</Label>
        <div className={s.head}>
          <h2>Moving should be exciting.<br /><em>Not overwhelming.</em></h2>
          <div>
            <p className={s.body}>Moving into a senior living community is a significant life transition. Between downsizing, organizing, preparing a home for sale, coordinating movers and managing timelines, residents and their families face dozens of decisions.</p>
            <p className={s.body}>Meanwhile, community staff are often left coordinating activities outside their core responsibilities, relying on emails, spreadsheets, phone calls and third parties for updates. Across multiple communities, each team tends to solve it differently, and leadership has little visibility into how move-ins are going.</p>
            <p className={s.body} style={{ color: 'var(--ink)', fontWeight: 650 }}>Project Move In brings that experience together, so every community can focus on welcoming residents.</p>
          </div>
        </div>
      </section>

      {/* Differentiation */}
      <SectionView name="senior-differentiation" className={s.section} aria-labelledby="diff-title">
        <Label n="03">A different approach</Label>
        <div className={s.head}>
          <h2 id="diff-title">Personalized doesn’t have to <em>mean manual.</em></h2>
          <div>
            <p className={s.body}>Most relocation support is either personal and labor-intensive, or automated and impersonal. Project Move In is designed to be both personal and efficient.</p>
            <p className={s.body}>Intelligent automation takes on the waiting, chasing and administrative work. Our team and yours stay focused on the conversations that matter, and residents keep every choice.</p>
          </div>
        </div>
        <div className={x.diff} role="table" aria-label="Manual coordination compared with Project Move In">
          <div role="row" style={{ display: 'contents' }}>
            <div className={x.diffHead} role="columnheader">The manual way</div>
            <div className={`${x.diffHead} ${x.diffUs}`} role="columnheader">With Project Move In</div>
          </div>
          {DIFF.map(([a, b]) => (
            <div role="row" key={a} style={{ display: 'contents' }}>
              <div className={`${x.diffCell} ${x.diffOld}`} role="cell"><span><span className={s.srOnly}>The manual way: </span>{a}</span></div>
              <div className={`${x.diffCell} ${x.diffNew}`} role="cell"><span><span className={s.srOnly}>With Project Move In: </span>{b}</span></div>
            </div>
          ))}
        </div>
        <p className={x.diffNote}>Automation handles the routine · People handle the moments that matter</p>
      </SectionView>

      {/* D. How it works (centerpiece) */}
      <SectionView name="senior-workflow" className={`${s.section} ${s.soft}`} id="how-it-works" aria-labelledby="how-title">
        <Label n="04">How it works</Label>
        <div className={s.head}>
          <h2 id="how-title">One connected <em>move‑in experience.</em></h2>
          <p className={s.body}>From the first resident handoff to move-in day, we configure and manage a workflow designed around each community.</p>
        </div>

        <figure className={x.flowWrap} aria-labelledby="flow-caption" style={{ margin: 0 }}>
          <div className={x.flowNode}>
            <span className={x.flowTag}>Your community</span>
            <b>Your CRM or a simple intake</b>
            <span>Your team introduces an incoming resident.</span>
          </div>
          <div className={x.flowArrow} aria-hidden="true"><span>→</span></div>
          <div className={x.flowPanel}>
            <div className={x.flowPanelHead}><strong>Project Move In</strong><span>Managed by WRKSTREAM</span></div>
            <ol className={x.flowSteps}>
              <li>Personalized resident intake</li>
              <li>Move-in plan and service needs</li>
              <li>Provider matching and referrals</li>
              <li>Coordination and follow-up</li>
              <li>Move-in readiness and progress</li>
            </ol>
            <div className={x.flowPeople}>
              <span>Automation</span> intake, reminders, matching, follow-up <span>Our team</span> exceptions and escalation
            </div>
          </div>
          <p className={x.flowReturn}>Progress updates flow back to your team</p>
          <figcaption id="flow-caption" className={s.srOnly}>
            Your community’s CRM or a simple intake hands an incoming resident to the Project Move In workflow, managed by
            WRKSTREAM: personalized intake, a move-in plan, provider matching and referrals, coordination and follow-up,
            then move-in readiness. Progress updates flow back to your team throughout.
          </figcaption>
        </figure>

        <div className={s.cols4} style={{ marginTop: 64 }}>
          {STEPS.map((st, i) => (
            <article key={st.title}>
              <span className={s.num}>Step 0{i + 1}</span>
              <h3>{st.title}</h3>
              <p>{st.body}</p>
            </article>
          ))}
        </div>

        <div className={`${x.grid3} ${x.who}`}>
          <article><span className={x.whoTag}>For residents + families</span><h3>Guidance and choice</h3><p>A clear plan, timely reminders and help finding the right services, with the final say always theirs.</p></article>
          <article><span className={x.whoTag}>For service providers</span><h3>Qualified referrals</h3><p>Introductions to residents who need their services, with the context to help well.</p></article>
          <article><span className={x.whoTag}>For community staff</span><h3>Visibility, fewer tasks</h3><p>Know where each incoming resident stands without chasing emails, calls and spreadsheets.</p></article>
        </div>
      </SectionView>

      {/* Enterprise / portfolio */}
      <SectionView name="senior-portfolio" className={`${s.section} ${s.dark}`} id="portfolio" aria-labelledby="portfolio-title">
        <Label n="05">For multi-community operators</Label>
        <div className={s.head}>
          <h2 id="portfolio-title">One partnership.<br /><em>An entire portfolio.</em></h2>
          <p className={s.body}>For operators running many communities, Project Move In is designed to bring every move-in onto one consistent, managed approach, while each community keeps the personal touch that sets it apart.</p>
        </div>
        <div className={x.portfolio}>
          <figure style={{ margin: 0 }} aria-labelledby="hub-caption">
            <PortfolioHub />
            <figcaption id="hub-caption" className={s.srOnly}>
              Conceptual diagram: your organization connects to Project Move In, which supports each of your communities. Standards
              and playbooks flow out to communities, and portfolio visibility flows back to leadership.
            </figcaption>
          </figure>
          <ul className={x.portfolioList}>
            {PORTFOLIO.map(([t, d]) => (
              <li key={t}><b>{t}</b><span>{d}</span></li>
            ))}
          </ul>
        </div>
        <p className={s.fine} style={{ marginTop: 40 }}>Conceptual illustration. Portfolio reporting and some automation are intended capabilities, prioritized with early partners.</p>
      </SectionView>

      {/* E. Service categories */}
      <section className={s.section} aria-labelledby="services-title">
        <Label n="06">Services</Label>
        <div className={s.head}>
          <h2 id="services-title">Support for every part <em>of the move.</em></h2>
          <p className={s.body}>Connect incoming residents with relevant relocation services based on their individual needs. Residents always choose their own providers.</p>
        </div>
        <div className={x.grid3}>
          {SERVICES.map((sv) => (
            <article key={sv.title} className={x.iconCard}>
              <span className={x.iconBadge}><Icon name={sv.icon} /></span>
              <h3>{sv.title}</h3>
              <p>{sv.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* F. Existing systems */}
      <section className={`${s.section} ${s.dark}`} aria-labelledby="systems-title">
        <Label n="07">Your existing systems</Label>
        <div className={s.head}>
          <h2 id="systems-title">Built around your community.<br /><em>Not the other way around.</em></h2>
          <div>
            <p className={s.body}>Keep the technology you already use. Project Move In is designed to complement your existing CRM, sales process and community operations. Whether you use WelcomeHome, another senior living CRM or a more traditional intake process, we work with your team to set up a resident handoff that fits how you operate, community by community.</p>
            <p className={s.body}>WRKSTREAM handles configuration, workflow management and ongoing technology support.</p>
          </div>
        </div>
        <Ecosystem
          inHead="Your communities today"
          inputs={[
            ['Your CRM', 'WelcomeHome or another system'],
            ['Simple intake', 'A form or an email handoff'],
            ['Sales + move-in team', 'Deposits and timelines'],
          ]}
          coreTag="Managed by WRKSTREAM"
          coreTitle={['Project', 'Move In']}
          coreBody="Configured around each community, run by our team, with nothing new for your staff to administer."
          coreChips={['Setup', 'Workflow', 'Support']}
          outHead="Resident + family experience"
          outputs={[
            ['A personal move-in plan', 'Needs, timing and preferences'],
            ['Help finding services', 'With the choice always theirs'],
            ['Proactive follow-up', 'Fewer loose ends before move-in'],
          ]}
          caption="Your community’s CRM, simple intake and sales and move-in team hand residents to Project Move In, which WRKSTREAM manages, giving residents and families a personal move-in plan, help finding services and proactive follow-up. Progress information returns to your community."
          footnote="↺ Progress and milestones return to your community"
        />
        <p className={s.fine} style={{ marginTop: 40 }}>WelcomeHome is named as an example of a senior living CRM, not a partnership or a confirmed integration. Initial handoffs can use a form, email or another agreed process.</p>
      </section>

      {/* G. Commercial model + roadmap */}
      <SectionView name="senior-roadmap" className={`${s.section} ${s.soft}`} id="roadmap" aria-labelledby="model-title">
        <Label n="08">Working together</Label>
        <div className={s.head}>
          <h2 id="model-title">Flexible to start.<br /><em>Built to scale.</em></h2>
          <div>
            <p className={s.body}>Every organization is different, so we don’t start with a price sheet. We shape the engagement around the number of communities, your goals and how you operate, and agree commercial terms together during discovery.</p>
            <p className={s.body}>Service provider partnerships are part of the intended model. Any referral relationship is disclosed to residents, and residents always choose their own providers.</p>
          </div>
        </div>
        <ol className={x.roadmap} aria-label="Implementation roadmap">
          {ROADMAP.map((r, i) => (
            <li key={r.t}>
              <span className={x.roadStep} aria-hidden="true">0{i + 1}</span>
              <h3>{r.t}</h3>
              <p>{r.d}</p>
            </li>
          ))}
        </ol>
        <div className={x.model} style={{ marginTop: 64 }}>
          <article className={x.modelCard}>
            <span className={x.modelWho}>Single communities</span>
            <h3>Start where you are</h3>
            <p>A managed move-in experience for one community, configured around your team and residents.</p>
          </article>
          <article className={`${x.modelCard} ${x.modelOngoing}`}>
            <span className={x.modelWho}>Multi-community operators</span>
            <h3>Design it with us</h3>
            <p>We’re inviting a small number of senior living operators to help shape Project Move In as design partners, starting with one or a few communities.</p>
          </article>
        </div>
        <p className={s.fine}>Commercial terms are agreed in writing with each organization. Paid referral relationships never decide which providers are suggested.</p>
      </SectionView>

      {/* H. Why WRKSTREAM */}
      <section className={s.section} aria-labelledby="why-title">
        <Label n="09">Why WRKSTREAM</Label>
        <div className={s.head}>
          <h2 id="why-title">Industry experience. Modern technology.<br /><em>A hands-on partner.</em></h2>
          <div>
            <p className={s.body}>WRKSTREAM combines firsthand experience developing senior relocation technology with expertise in product development, intelligent automation and business operations.</p>
            <p className={s.body}>We understand the complexities of resident transitions, and we believe technology should simplify the experience for everyone involved, not add another layer of administrative work.</p>
            <p className={s.body} style={{ color: 'var(--ink)', fontWeight: 650 }}>We don’t just deliver software. We design, implement and manage solutions around the way your organization operates.</p>
          </div>
        </div>
        <div className={x.beyond}>
          <div>
            <h3>Move-ins are a starting point.</h3>
            <p>Many of our conversations open up broader operational and technology questions. If something else is on your list, bring it to the introduction.</p>
          </div>
          <ul className={x.chips} aria-label="Other topics we can explore">
            {BEYOND.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </div>
      </section>

      <section className={`${s.section} ${s.soft}`}>
        <Label n="10">Questions worth asking</Label>
        <div className={s.head}>
          <h2>Straight <em>answers.</em></h2>
          <p className={s.body}>If your question isn’t here, bring it to the introduction.</p>
        </div>
        <div className={s.faq}>
          {FAQ.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>

      {/* I. Final CTA */}
      <ClosingCta
        href={BOOK}
        kicker="Explore what’s possible · No commitment required"
        title={<>Let’s make moving in easier, <em>at every community.</em></>}
        body="Whether you operate one community or fifty, we’d welcome a conversation about move-ins and the broader operational and technology opportunities across your organization."
        cta="senior-footer"
        ctaLabel={CTA}
        emailSubject="Project Move In"
      />
      <JsonLd nodes={jsonLd} />
    </main>
  );
}

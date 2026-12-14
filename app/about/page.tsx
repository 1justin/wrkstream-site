import Link from 'next/link';
import { BOOKING_URL, SITE_URL } from '../solutions/config';
import { JsonLd, ORG_ID, breadcrumbs, pageMeta } from '../solutions/components/chrome';
import a from './about.module.css';

const PATH = '/about';
const PERSON_ID = `${SITE_URL}/#justin-mayer`;
const DESCRIPTION = 'Meet Justin Mayer, founder of WRKSTREAM in Chicago. Product and technology advisory, fractional leadership, workshops, and hands-on hardware and software experience.';
export const metadata = pageMeta(PATH, 'About Justin Mayer | WRKSTREAM', DESCRIPTION);

const proof = [
  { name: 'Honeywell', context: 'Hardware product development', body: 'Hardware development, manufacturing and commercialization across Honeywell brands, including System Sensor.' },
  { name: 'Life Fitness', context: 'Global product leadership', body: 'Product strategy and cross-functional execution across a $420M global portfolio, connecting engineering, design, operations and commercial priorities.', href: '/work/life-fitness', action: 'Explore the portfolio work' },
  { name: 'Clarke', context: 'Enterprise AI advisory', body: 'Helped reframe a multi-year AI initiative as a focused first version that could prove value in weeks, with clearer scope, ownership and governance.', href: '/work/enterprise-ai-advisory', action: 'Read the advisory case study' },
  { name: 'Sertler & Associates', context: 'Digital presence + connected systems', body: 'A five-language agency website built around the team’s strengths, connected to inquiry handling and supported by search, analytics and an ongoing content plan.', href: '/work/sertler-associates', action: 'Read the agency case study' },
];

function IntroLink({ cta, children }: { cta: string; children: React.ReactNode }) {
  return <a href={BOOKING_URL} className={a.button} target="_blank" rel="noopener noreferrer" data-cta={cta}>{children}<span className={a.srOnly}> (opens TidyCal in a new tab)</span></a>;
}

export default function AboutPage() {
  return <main className={a.page}>
    <nav className={a.nav} aria-label="Primary navigation">
      <Link className={a.wordmark} href="/" aria-label="WRKSTREAM home"><span>WRK</span>STREAM</Link>
      <div className={a.navLinks}><Link href="/solutions">Solutions</Link><Link href="/work">Work</Link><Link href="/about" aria-current="page">About</Link><Link href="/#building">Ventures</Link></div>
      <IntroLink cta="about-nav">Book an intro call</IntroLink>
    </nav>

    <header className={a.hero}>
      <p className={a.eyebrow}>Justin Mayer / Founder, WRKSTREAM / Chicago</p>
      <h1><span>I build my way</span><br/><em>to better answers.</em></h1>
      <div className={a.heroBottom}>
        <p className={a.background}>My background spans hardware engineering, product leadership and commercialization. Today, that experience connects the physical and digital sides of building a business.</p>
        <div className={a.intro}>
          <p>WRKSTREAM is a Chicago-based product and venture studio led by Justin Mayer. We work with founders, business owners and leadership teams on product strategy, technology decisions and getting the right things built.</p>
          <p>Engagements range from focused advisory and working sessions to fractional product and technology leadership. We also design and build websites, software and connected systems.</p>
          <div className={a.actions}><IntroLink cta="about-hero">Book a 15-minute intro</IntroLink><a className={a.textLink} href="#how-i-work">How I work</a></div>
        </div>
      </div>
      <div className={a.identityLinks}><a href="https://www.linkedin.com/in/cjustinmayer/" target="_blank" rel="noopener noreferrer">Justin Mayer on LinkedIn</a><a href="mailto:justin@wrkstream.com">justin@wrkstream.com</a><span>Based in Chicago. Working with clients across the U.S.</span></div>
    </header>

    <section className={a.section} aria-labelledby="proof-title" id="experience">
      <div className={a.sectionHead}><p className={a.eyebrow}>Experience / Selected work</p><h2 id="proof-title">The work behind<br/><em>the judgment.</em></h2></div>
      <div className={a.featuredWork}>
        <article>
          <Link href="/work/sketch-to-ip" className={a.workImage}><img src="/work/inmovement/workstation/concept.png" alt="Concept drawing of the InMovement mobile workstation" width="1280" height="720" loading="lazy"/></Link>
          <p className={a.eyebrow}>Physical products / InMovement</p><h3>From sketch to something people use.</h3><p>Customer research, prototypes, engineering, manufacturing and launch. Building physical products taught me to work through the details that make an idea useful in the real world.</p>
          <p className={a.evidence}><b>7 issued U.S. patents naming Justin</b><span>Three utility patents and four design patents in the InMovement portfolio.</span></p>
          <Link className={a.textLink} href="/work/sketch-to-ip">See the products and patent records</Link>
        </article>
        <article>
          <Link href="/work/harboriq" className={`${a.workImage} ${a.softwareImage}`}><img src="/work/harboriq-dashboard.jpg" alt="HarborIQ agency command center interface" width="1280" height="720" loading="lazy"/></Link>
          <p className={a.eyebrow}>Software + operating experience / HarborIQ</p><h3>Building the business around the product.</h3><p>I built and operate HarborIQ, an AI-native operating platform for independent insurance agencies. The work brings product decisions, customer needs and day-to-day operating realities into the same conversation.</p>
          <p className={a.evidence}><b>An operating venture</b><span>Hands-on product and software work alongside client engagements.</span></p>
          <Link className={a.textLink} href="/work/harboriq">Explore HarborIQ</Link>
        </article>
      </div>
      <div className={a.proofRows}>{proof.map(item => <article key={item.name}><div><p className={a.eyebrow}>{item.context}</p><h3>{item.name}</h3></div><div><p>{item.body}</p>{item.href && <Link className={a.textLink} href={item.href}>{item.action}</Link>}</div></article>)}</div>
    </section>

    <section className={`${a.section} ${a.oasis}`} aria-labelledby="oasis-title" id="oasis-story">
      <p className={a.eyebrow}>A product roadmap engagement / Oasis Water Coolers</p>
      <div className={a.storyGrid}>
        <div><h2 id="oasis-title">They rejected the label.<br/><em>Their customers wanted the outcome.</em></h2><blockquote>“That’s what a smart water cooler is? I want that.”<cite>Customer response during roadmap research</cite></blockquote></div>
        <div className={a.storyCopy}><p>Oasis asked me to help shape its product roadmap. The starting rule was clear: “We don’t want smart water coolers.” Earlier research suggested the market found them too expensive.</p><p>I went and listened to the people who serviced the coolers. They lost track of units inside huge buildings. Technician turnover kept erasing what the field knew. Service documents weren’t helping the people doing the work.</p><p>We made the idea concrete: a cooler that could be found, understood and serviced. Once customers could see what that meant, the conversation changed.</p><p>The useful question was what would make their work better. That experience still shapes how I approach a new product or technology decision.</p></div>
      </div>
    </section>

    <section className={`${a.section} ${a.working}`} id="how-i-work" aria-labelledby="working-title">
      <div className={a.workingGrid}><div><p className={a.eyebrow}>The working relationship</p><h2 id="working-title">How I <em>work.</em></h2></div><div className={a.workingCopy}>
        <p>I love building products and businesses. I care about how something works and how it feels to use. My background spans hardware and software, so I’m comfortable working through the details that connect an idea to a finished product.</p>
        <p>I use frameworks to help people understand the problem, make decisions and get moving. The framework should make the work clearer, never become another project to manage.</p>
        <p>You’ll get direct communication and honest feedback. I expect the same in return. We should be able to challenge an idea without making it personal.</p>
        <p>I choose engagements where people take responsibility, treat each other with respect and care more about making progress than protecting their position.</p>
        <p className={a.delivery}>I stay close to the work and bring in trusted specialists when a project needs additional capability.</p>
      </div></div>
    </section>

    <section className={a.section} aria-labelledby="engagement-title">
      <div className={a.sectionHead}><p className={a.eyebrow}>Ways to work together</p><h2 id="engagement-title">Where I can <em>help.</em></h2></div>
      <div className={a.engagements}>
        <article className={a.fractional}><div><p className={a.eyebrow}>Founders, owners + leadership teams</p><h3>Advisory + fractional leadership</h3></div><div><p>A product and technology partner for consequential decisions, team alignment and delivery. Focused advice or ongoing leadership around a clearly agreed remit.</p><IntroLink cta="about-fractional">Discuss advisory or fractional support</IntroLink></div></article>
        <article><h3>Strategy + innovation workshops</h3><div><p>A focused working session around an AI, product or technology decision. Preparation, facilitation and a practical action plan.</p><Link className={a.textLink} href="/solutions/strategy-innovation-workshops">Explore the workshops</Link></div></article>
        <article><h3>Websites, products + connected systems</h3><div><p>Hands-on work to launch a stronger digital presence, develop a useful product or connect the systems behind the business.</p><Link className={a.textLink} href="/solutions">Explore solutions</Link></div></article>
      </div>
      <div className={a.industryLinks}><span>Industry work</span><Link href="/solutions/insurance">Insurance agency growth</Link><Link href="/solutions/environmental-waste">Environmental + waste technology</Link></div>
    </section>

    <footer className={a.footer}>
      <p className={a.eyebrow}>Start with a 15-minute conversation</p><h2>What are you<br/><em>trying to solve?</em></h2><p>Tell me what you’re working on, where you’re stuck and what needs to happen next.</p>
      <div className={a.actions}><IntroLink cta="about-footer">Book a 15-minute intro</IntroLink><a className={a.textLink} href="mailto:justin@wrkstream.com?subject=Advisory%20or%20project%20conversation">Email Justin</a></div>
      <div className={a.footerBottom}><Link className={a.wordmark} href="/"><span>WRK</span>STREAM</Link><a href="https://www.linkedin.com/in/cjustinmayer/" target="_blank" rel="noopener noreferrer">Justin Mayer on LinkedIn</a><small>Chicago / Product + venture studio</small></div>
    </footer>
    <JsonLd nodes={[
      { '@type': 'AboutPage', '@id': `${SITE_URL}${PATH}#webpage`, url: `${SITE_URL}${PATH}`, name: 'About Justin Mayer | WRKSTREAM', description: DESCRIPTION, inLanguage: 'en-US', about: [{ '@id': PERSON_ID }, { '@id': ORG_ID }], mainEntity: { '@id': PERSON_ID }, author: { '@id': PERSON_ID }, publisher: { '@id': ORG_ID }, breadcrumb: { '@id': `${SITE_URL}${PATH}#breadcrumb` } },
      { ...breadcrumbs([['Home', '/'], ['About', PATH]]), '@id': `${SITE_URL}${PATH}#breadcrumb` },
    ]}/>
  </main>;
}

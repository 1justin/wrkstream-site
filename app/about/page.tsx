import Link from 'next/link';
import { BOOKING_URL, SITE_URL } from '../solutions/config';
import { JsonLd, ORG_ID, breadcrumbs, pageMeta } from '../solutions/components/chrome';
import a from './about.module.css';

const PATH = '/about';
const PERSON_ID = `${SITE_URL}/#justin-mayer`;
const TITLE = 'About WRKSTREAM | Product & Technology Studio';
const DESCRIPTION = 'WRKSTREAM is a Chicago-based product and venture studio helping businesses grow and put technology to work through agency growth programs, AI workshops and advisory.';
export const metadata = pageMeta(PATH, TITLE, DESCRIPTION);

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
      <p className={a.eyebrow}>About WRKSTREAM / Chicago</p>
      <h1>Built around<br/><em>your business.</em></h1>
      <div className={a.heroBottom}>
        <p className={a.background}>WRKSTREAM is a Chicago-based product and venture studio. We help businesses grow and put technology to work through advisory, practical implementation and ongoing support.</p>
        <div className={a.intro}>
          <p>For many teams, keeping up with tools, disconnected systems and changing AI options has become a job of its own. Switching systems can feel risky. Standing still has a cost too.</p>
          <p>We start with the business, agree on what needs to improve and take on the research, digital work and system changes that support it.</p>
          <div className={a.actions}><IntroLink cta="about-hero">Book a 15-minute intro</IntroLink><a className={a.textLink} href="#how-we-work">How we work</a></div>
        </div>
      </div>
      <div className={a.identityLinks}><a href="https://www.linkedin.com/company/wrkstream/" target="_blank" rel="noopener noreferrer">WRKSTREAM on LinkedIn</a><span>Based in Chicago. Working with clients across the U.S.</span></div>
    </header>

    <section className={a.section} aria-labelledby="focus-title" id="our-focus">
      <div className={a.sectionHead}><p className={a.eyebrow}>What we help businesses do</p><h2 id="focus-title">Make technology<br/><em>useful to the business.</em></h2></div>
      <div className={a.focusGrid}>
        <article><p className={a.eyebrow}>Independent insurance agencies</p><h3>Build a more focused approach to growth.</h3><p>Agencies come to us looking for more business, often with systems they’re frustrated by and hesitant to replace. We look at growth across prospecting, existing accounts and the agency’s public presence.</p><p>The work connects prioritized prospect and follow-up lists with the agency’s book, preferred customers and carrier appetite. Website improvements and digital assets support that same growth plan.</p><p className={a.focusNote}>Your producers focus on outreach and closing. We handle the agreed research, digital work and system improvements.</p><Link className={a.textLink} href="/solutions/insurance">Explore agency growth</Link></article>
        <article><p className={a.eyebrow}>Leadership teams across industries</p><h3>Put AI into practical use.</h3><p>Leadership teams need a way to choose useful applications, introduce them responsibly and help people adopt them. Another list of tools rarely settles the decision.</p><p>Our working sessions bring use cases, workflows, adoption and governance into a practical plan. Teams leave with priorities, owners and next steps tied to the business problem.</p><p className={a.focusNote}>Focused workshops and advisory work help turn interest into a first move the team can act on.</p><Link className={a.textLink} href="/solutions/strategy-innovation-workshops">Explore workshops + advisory</Link></article>
      </div>
      <div className={a.advisoryNote}><p>We also provide product and technology advisory, fractional leadership and hands-on implementation for founders, owners and leadership teams across industries.</p><IntroLink cta="about-fractional">Discuss your business</IntroLink></div>
      <div className={a.industryLinks}><span>Other industry work</span><Link href="/solutions/environmental-waste">Environmental + waste technology</Link><Link href="/solutions">Explore all solutions</Link></div>
    </section>

    <section className={`${a.section} ${a.proofSection}`} aria-labelledby="proof-title" id="experience">
      <div className={a.sectionHead}><p className={a.eyebrow}>Selected work</p><h2 id="proof-title">See the work<br/><em>in practice.</em></h2></div>
      <div className={a.featuredWork}>
        <article><Link href="/work/sertler-associates" className={`${a.workImage} ${a.softwareImage}`}><img src="/work/sertler-website.jpg" alt="The multilingual Sertler & Associates website on a laptop" width="1280" height="720" loading="lazy"/></Link><p className={a.eyebrow}>WRKSTREAM project / Sertler &amp; Associates</p><h3>A stronger digital presence, connected to the agency.</h3><p>A five-language website built around the team’s strengths, with inquiry handling connected to HarborIQ. Search and analytics now help guide the agency’s next improvements.</p><Link className={a.textLink} href="/work/sertler-associates">Read the agency case study</Link></article>
        <article><figure className={a.workFigure}><Link href="/work/enterprise-ai-advisory" className={`${a.workImage} ${a.clarkeImage}`} aria-label="Read the Clarke enterprise AI advisory case study"><img src="/work/clarke-team.jpg" alt="Clarke team members volunteering together in a community garden" width="900" height="900" loading="lazy"/></Link><figcaption>Photo: <a href="https://www.clarke.com/" target="_blank" rel="noopener noreferrer">Clarke</a></figcaption></figure><p className={a.eyebrow}>Advisory / Clarke</p><h3>A clearer first investment in AI.</h3><p>Our advisory work helped an enterprise team reframe a broad AI initiative around a focused first version, with clearer scope, ownership and governance.</p><Link className={a.textLink} href="/work/enterprise-ai-advisory">Read the advisory case study</Link></article>
      </div>
      <div className={a.founder} id="justin-mayer"><div><p className={a.eyebrow}>Our background</p><h3>Founded by Justin Mayer.</h3></div><div><p>Justin’s background spans hardware engineering for Fortune 100 brands, product leadership and commercialization, including responsibility for a $420M global product portfolio.</p><p>He has also built and operated multiple software platforms. That experience across physical products, software and business operations shapes how WRKSTREAM approaches client work.</p></div></div>
    </section>

    <section className={`${a.section} ${a.working}`} id="how-we-work" aria-labelledby="working-title">
      <div className={a.workingGrid}><div><p className={a.eyebrow}>The working relationship</p><h2 id="working-title">How we <em>work.</em></h2></div><div className={a.workingCopy}>
        <p>We care about how something works and how it feels to use. Our experience spans hardware and software, so business needs and the details of delivery stay connected.</p>
        <p>We use frameworks to help people understand the problem, make decisions and get moving. The framework should make the work clearer, never become another project to manage.</p>
        <p>You’ll get direct communication and honest feedback. We expect the same in return. Good ideas should stand up to challenge without making the discussion personal.</p>
        <p>We choose engagements where people take responsibility, treat each other with respect and care more about making progress than protecting their position.</p>
        <p className={a.delivery}>Each engagement has a clear lead, an agreed scope and defined deliverables. We bring in trusted specialists when additional capability is needed.</p>
      </div></div>
    </section>

    <footer className={a.footer}>
      <p className={a.eyebrow}>Start with a 15-minute conversation</p><h2>What needs to<br/><em>move forward?</em></h2><p>Tell us what you’re working on, where you’re stuck and what needs to happen next.</p>
      <div className={a.actions}><IntroLink cta="about-footer">Book a 15-minute intro</IntroLink></div>
      <div className={a.footerBottom}><Link className={a.wordmark} href="/"><span>WRK</span>STREAM</Link><a href="https://www.linkedin.com/company/wrkstream/" target="_blank" rel="noopener noreferrer">WRKSTREAM on LinkedIn</a><small>Chicago / Product + venture studio</small></div>
    </footer>
    <JsonLd nodes={[
      { '@type': 'AboutPage', '@id': `${SITE_URL}${PATH}#webpage`, url: `${SITE_URL}${PATH}`, name: TITLE, description: DESCRIPTION, inLanguage: 'en-US', about: { '@id': ORG_ID }, mainEntity: { '@id': ORG_ID }, mentions: { '@id': PERSON_ID }, author: { '@id': ORG_ID }, publisher: { '@id': ORG_ID }, breadcrumb: { '@id': `${SITE_URL}${PATH}#breadcrumb` } },
      { ...breadcrumbs([['Home', '/'], ['About', PATH]]), '@id': `${SITE_URL}${PATH}#breadcrumb` },
    ]}/>
  </main>;
}

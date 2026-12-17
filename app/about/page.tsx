import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import { BOOKING_URL, SITE_URL } from '../solutions/config';
import { JsonLd, ORG_ID, breadcrumbs, pageMeta } from '../solutions/components/chrome';
import a from './about.module.css';

const PATH = '/about';
const PERSON_ID = `${SITE_URL}/#justin-mayer`;
const TITLE = 'About WRKSTREAM | Product + Venture Studio';
const DESCRIPTION = 'Get to know WRKSTREAM, a Chicago product and venture studio with experience bringing hardware and software to market. See our work and what to expect from the team.';
const BOOKING_LABEL = 'Book a 15-minute intro';

export const metadata = pageMeta(PATH, TITLE, DESCRIPTION);

const projects = [
  {
    name: 'InMovement',
    category: 'Hardware product leadership',
    summary: 'At InMovement, a sit-to-stand workstation went from concept through design, sourcing and manufacturing to shipment in nine months.',
    href: '/work/sketch-to-ip',
    image: '/work/inmovement/dt20-standing-desk.webp',
    alt: 'InMovement desktop sit-to-stand workstation',
  },
  {
    name: 'HarborIQ',
    category: 'WRKSTREAM venture',
    summary: 'We build and operate HarborIQ, software that gives independent insurance agencies one place to see accounts, renewals and the work that needs attention.',
    href: '/work/harboriq',
    image: '/work/harboriq-dashboard.jpg',
    alt: 'HarborIQ dashboard showing agency accounts, renewals and tasks',
  },
  {
    name: 'Clarke',
    category: 'Enterprise AI advisory',
    summary: 'Advisory work helped Clarke narrow a proposed multi-year AI program to one use case the team could test in weeks.',
    href: '/work/enterprise-ai-advisory',
    image: '/work/clarke-team.jpg',
    alt: 'Clarke team members volunteering in a community garden',
    credit: { name: 'Clarke', href: 'https://www.clarke.com/' },
  },
];

const workingRelationship = [
  {
    title: 'Know what we’re solving',
    summary: 'We agree on what needs to change, what we’ll deliver and who’s responsible for it. You know what you’re committing to before the work starts.',
  },
  {
    title: 'See the work take shape',
    summary: 'You’ll work directly with the people doing the work. We share drafts and working versions, explain the tradeoffs and talk through decisions with you.',
  },
  {
    title: 'Know where things stand',
    summary: 'If something isn’t working, we’ll tell you what we found and what we’d change. At handoff, you’ll know what’s ready, what’s still open and who owns the next step.',
  },
];

export default function AboutPage() {
  return (
    <div className={a.page}>
      <SiteHeader cta="about-nav" ctaLabel={BOOKING_LABEL} />
      <main>
        <header className={a.hero} aria-labelledby="about-title">
          <p className={a.eyebrow}>About WRKSTREAM</p>
          <div className={a.heroContent}>
            <h1 id="about-title">We’ve taken ideas<br className={a.heroBreak} /> <em>from sketch to market.</em></h1>
            <div>
              <p className={a.intro}>We’re a Chicago product and venture studio. We bring experience in hardware and software to your project, from deciding what to build to getting it into customers’ hands.</p>
              <a className={a.heroLink} href="#how-we-work">See how we work <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </header>

        <section className={`${a.section} ${a.proof}`} id="experience" aria-labelledby="proof-title">
          <div className={a.sectionHead}>
            <h2 id="proof-title">Selected projects</h2>
            <Link className={a.textLink} href="/work">See all work <span aria-hidden="true">↗</span></Link>
          </div>
          <div className={a.projects}>
            {projects.map((project, index) => (
              <article className={a.project} key={project.name}>
                <figure className={a.projectImage}>
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 720px) calc(100vw - 36px), (max-width: 1328px) 31vw, 410px"
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                  {project.credit && (
                    <figcaption>Photo: <a href={project.credit.href} target="_blank" rel="noopener noreferrer">{project.credit.name}</a></figcaption>
                  )}
                </figure>
                <div className={a.projectCopy}>
                  <p className={a.projectCategory}>{project.category}</p>
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <Link className={a.textLink} href={project.href}>
                    Read the case study<span className={a.srOnly}> about {project.name}</span> <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`${a.section} ${a.why}`} id="our-focus" aria-labelledby="why-title">
          <h2 id="why-title">We like figuring out <em>how things work.</em></h2>
          <div>
            <p>We care how something feels to use and what it takes to make it work in your business. A sketch or a small prototype helps us find out what people need while there’s still time to change the design.</p>
            <p>We’re always trying new tools and techniques. When one looks useful, including AI, we try it on a real task and see what it improves for your team.</p>
          </div>
        </section>

        <section className={a.section} id="how-we-work" aria-labelledby="working-title">
          <h2 id="working-title">What it’s like to work with us</h2>
          <div className={a.working}>
            {workingRelationship.map(item => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
          <aside className={a.background} id="justin-mayer" aria-labelledby="background-title">
            <h3 id="background-title">Studio background</h3>
            <p>Justin Mayer founded WRKSTREAM in Chicago. His background spans hardware engineering, bringing products to market and operating software platforms.</p>
          </aside>
        </section>
      </main>

      <footer className={a.footer}>
        <h2>What are you <em>working on?</em></h2>
        <p>Tell us what needs to change and what you’ve tried so far. We’ll talk about where to start and how we can help.</p>
        <a className={a.button} href={BOOKING_URL} target="_blank" rel="noopener noreferrer" data-cta="about-footer">
          {BOOKING_LABEL} <span aria-hidden="true">↗</span><span className={a.srOnly}> (opens TidyCal in a new tab)</span>
        </a>
        <div className={a.footerBottom}>
          <Link className={a.wordmark} href="/" aria-label="WRKSTREAM home"><span>WRK</span>STREAM</Link>
          <a href="https://www.linkedin.com/company/wrkstream/" target="_blank" rel="noopener noreferrer">WRKSTREAM on LinkedIn</a>
          <small>Chicago / Product + venture studio</small>
        </div>
      </footer>
      <JsonLd nodes={[
        { '@type': 'AboutPage', '@id': `${SITE_URL}${PATH}#webpage`, url: `${SITE_URL}${PATH}`, name: TITLE, description: DESCRIPTION, inLanguage: 'en-US', about: { '@id': ORG_ID }, mainEntity: { '@id': ORG_ID }, mentions: { '@id': PERSON_ID }, author: { '@id': ORG_ID }, publisher: { '@id': ORG_ID }, breadcrumb: { '@id': `${SITE_URL}${PATH}#breadcrumb` } },
        { ...breadcrumbs([['Home', '/'], ['About', PATH]]), '@id': `${SITE_URL}${PATH}#breadcrumb` },
      ]} />
    </div>
  );
}

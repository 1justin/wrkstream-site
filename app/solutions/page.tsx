import Link from 'next/link';
import { BOOKING_URL, SITE_URL, usd } from './config';
import { OFFERINGS } from './digital';
import { BookLink, JsonLd, Label, SolutionsNav, breadcrumbs, pageMeta } from './components/chrome';
import s from './solutions.module.css';
import h from './hub.module.css';

const TITLE = 'Solutions | WRKSTREAM';
const DESCRIPTION = 'Launch or improve your digital presence, build a working product, or improve systems, workflows and AI with WRKSTREAM. Explore workshops and industry programs.';
const BOOKING_LABEL = 'Book a 15-minute intro';
const DIGITAL = '/solutions/digital-experiences';
const ASSESSMENT = '/solutions/business-assessment';
const WORKSHOPS = '/solutions/strategy-innovation-workshops';
const launchPrice = usd(OFFERINGS[0].from);

export const metadata = pageMeta('/solutions', TITLE, DESCRIPTION);

const industries = [
  {
    title: 'Insurance',
    body: 'Help independent agencies find the right prospects, grow existing accounts and make better use of the systems they already have.',
    href: '/solutions/insurance',
    action: 'Explore agency growth',
  },
  {
    title: 'Senior living',
    body: 'Project Move In helps communities coordinate resident moves, with a plan for each household and visibility across locations.',
    href: '/solutions/senior-living',
    action: 'Explore Project Move In',
  },
  {
    title: 'Environmental + waste',
    body: 'Get help choosing and connecting technology for operations, waste acceptance and regulatory workflows.',
    href: '/solutions/environmental-waste',
    action: 'Explore technology services',
  },
  {
    title: 'Fitness + wellness',
    body: 'Attract customers, keep them longer and simplify the technology behind sales and service.',
  },
];

const Arrow = () => <span aria-hidden="true">↗</span>;

export default function SolutionsHub() {
  const catalog = [
    { title: 'Digital Experiences', href: DIGITAL },
    { title: 'Business & technology assessment', href: ASSESSMENT },
    { title: 'Strategy & innovation workshops', href: WORKSHOPS },
    ...industries.flatMap(industry => industry.href ? [{ title: industry.title, href: industry.href }] : []),
  ];

  return (
    <main className={`${s.page} ${h.page}`}>
      <SolutionsNav cta="solutions-nav" ctaLabel={BOOKING_LABEL} />
      <header className={`${s.hero} ${h.hero}`}>
        <Label>Solutions</Label>
        <h1>What do you need <em>help with?</em></h1>
        <p>Here’s what we can build with you and what a first engagement looks like.</p>
      </header>

      <section className={`${s.section} ${h.paths}`} aria-label="Ways to start">
        <div className={h.pathGrid}>
          <article className={h.path}>
            <h2>Launch or improve your digital presence</h2>
            <p>For a new business or a site you’ve outgrown. We start with what customers need to know and do, then plan the site, copy and visuals around it.</p>
            <p className={h.price}>Projects start at {launchPrice}</p>
            <Link className={h.pathAction} href={DIGITAL}>Explore digital experiences <Arrow /></Link>
          </article>
          <article className={h.path}>
            <h2>Build a working product</h2>
            <p>Bring an idea or a prototype. We’ll agree on who it’s for and what it needs to do, then scope an MVP or a full product build.</p>
            <a className={h.pathAction} href={BOOKING_URL} target="_blank" rel="noopener noreferrer" data-cta="solutions-product">
              {BOOKING_LABEL} <Arrow /><span className={s.srOnly}> (opens TidyCal in a new tab)</span>
            </a>
          </article>
          <article className={h.path}>
            <h2>Optimize systems, workflows and AI</h2>
            <p>If your team is working around disconnected tools or doing too much by hand, start with a three-week review. You’ll get a roadmap for what to keep, connect or change.</p>
            <Link className={h.pathAction} href={ASSESSMENT}>See the technology assessment <Arrow /></Link>
          </article>
        </div>
      </section>

      <section className={`${s.section} ${h.workshops}`} aria-labelledby="workshops-title">
        <div>
          <h2 id="workshops-title">Need your team to make a decision first?</h2>
          <p>Bring a question about AI, product or technology. In a half-day or full-day workshop, we’ll work through the options and leave your team with a written plan.</p>
        </div>
        <Link className={h.textLink} href={WORKSHOPS}>Explore strategy and AI workshops <Arrow /></Link>
      </section>

      <section className={`${s.section} ${h.industries}`} aria-labelledby="industries-title">
        <h2 id="industries-title">Industry programs</h2>
        <div className={h.industryGrid}>
          {industries.map(industry => (
            <article className={h.industry} key={industry.title}>
              <h3>{industry.title}</h3>
              <p>{industry.body}</p>
              {industry.href ? (
                <Link className={h.textLink} href={industry.href}>{industry.action} <Arrow /></Link>
              ) : (
                <a className={h.textLink} href={BOOKING_URL} target="_blank" rel="noopener noreferrer" data-cta="solutions-fitness">
                  {BOOKING_LABEL} <Arrow /><span className={s.srOnly}> (opens TidyCal in a new tab)</span>
                </a>
              )}
            </article>
          ))}
        </div>
        <p className={h.carrier}>Carrier or MGA? <Link className={h.textLink} href="/solutions/insurance/partners">See how we help your appointed agencies grow <Arrow /></Link></p>
      </section>

      <footer className={h.footer}>
        <h2>Tell us what needs to change</h2>
        <p>On a 15-minute call, we’ll talk about what you need and where it makes sense to start.</p>
        <BookLink cta="solutions-footer" variant="light">{BOOKING_LABEL}</BookLink>
      </footer>
      <JsonLd nodes={[
        breadcrumbs([['Home', '/'], ['Solutions', '/solutions']]),
        {
          '@type': 'ItemList',
          name: 'WRKSTREAM solutions',
          itemListElement: catalog.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.title,
            url: `${SITE_URL}${item.href}`,
          })),
        },
      ]} />
    </main>
  );
}

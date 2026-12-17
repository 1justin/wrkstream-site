import Image from 'next/image';
import SiteHeader from './components/SiteHeader';
import h from './home.module.css';

const Arrow = ({ down = false }: { down?: boolean }) => <span aria-hidden="true">{down ? '↓' : '↗'}</span>;
const bookingLabel = 'Book a 15-minute intro';
const bookProps = {
  href: 'https://tidycal.com/cjmayer/15-minute-intro',
  target: '_blank',
  rel: 'noopener noreferrer',
};

const offers = [
  {
    title: 'Launch a better website',
    summary: 'Explain what you do, show your work and make it easy for customers to get in touch. We can help with the copy and visuals, too.',
    href: '/solutions/digital-experiences',
    action: 'See website packages',
  },
  {
    title: 'Build a first version',
    summary: 'Work out what your product needs to do, then build a version you can put in front of real users.',
    href: '#contact',
    action: 'Talk about your product',
  },
  {
    title: 'Improve how work gets done',
    summary: 'Find the bottlenecks in your day-to-day work. We can connect tools you already use and automate repetitive steps.',
    href: '/solutions/business-assessment',
    action: 'See the technology assessment',
  },
];

const work = [
  {
    type: 'Insurance website',
    title: 'Sertler & Associates',
    outcome: 'Built a five-language website and connected inquiries to the agency’s workflow.',
    href: '/work/sertler-associates',
    image: '/work/sertler-website.jpg',
    alt: 'Sertler & Associates website displayed on a laptop',
  },
  {
    type: 'Enterprise advisory',
    title: 'Clarke',
    outcome: 'Helped Clarke narrow a multi-year AI plan to one use case the team could test in weeks.',
    href: '/work/enterprise-ai-advisory',
    image: '/work/ai-working-session.jpg',
    alt: 'Representative AI strategy working session',
  },
  {
    type: 'Interactive product',
    title: 'Universe Companion',
    outcome: 'Helped design a guide that lets fans explore a sprawling story without spoilers.',
    href: '/work/universe-companion',
    image: '/work/universe-companion/showcase.jpg',
    alt: 'Universe Companion interactive guide on a desktop monitor',
  },
];

// These groups describe industries, not identical relationships with the companies.
const experience = [
  { domain: 'Industrial + environmental', brands: ['Honeywell', 'System Sensor', 'Rockwell Automation', 'Oasis Water Coolers', 'Pawnee Waste'] },
  { domain: 'Technology + software', brands: ['HP', 'PTC', 'Logitech', 'GeoCam'] },
  { domain: 'Consumer + fitness', brands: ['Brunswick', 'Life Fitness', 'F45'] },
];

export default function Home() {
  return (
    <div className={h.page}>
      <SiteHeader cta="home-nav" ctaLabel={bookingLabel} tone="dark" />
      <main>
        <section className={h.hero} id="top" aria-labelledby="home-title">
          <div className={`shell ${h.heroInner}`}>
            <div className={h.heroMeta}>
              <span className="eyebrow">Product + venture studio</span>
              <span className="eyebrow">Chicago / working everywhere</span>
            </div>
            <h1 id="home-title">We build better <em>businesses.</em></h1>
            <div className={h.heroBottom}>
              <div>
                <p>We build websites and software, connect the systems your team relies on, and help you decide where to invest in technology.</p>
                <div className="button-row">
                  <a className="button primary" href="#start">See how we can help <Arrow down /></a>
                  <a className="button ghost" data-cta="home-hero" {...bookProps}>{bookingLabel} <Arrow /></a>
                </div>
              </div>
              <div className={h.drawing} aria-hidden="true">
                <svg viewBox="0 0 560 210" fill="none">
                  <g opacity=".3" stroke="currentColor" strokeWidth=".65">
                    <path d="M28 40H532M28 170H532M75 20V190M280 20V190M485 20V190" />
                    <path d="M69 34H81M75 28V40M479 164H491M485 158V170" />
                  </g>
                  <path d="M75 105H180L205 80H255M305 80L330 105H388M488 105H520" stroke="currentColor" strokeWidth="2" />
                  <circle cx="75" cy="105" r="6" fill="currentColor" />
                  <path d="M280 55L305 80L280 105L255 80ZM388 67H488V143H388Z" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M400 81H476M400 94H444M400 109H455M400 129H428" stroke="currentColor" />
                  <circle cx="520" cy="105" r="5" fill="currentColor" />
                  <g fill="currentColor" className={h.drawingLabels}>
                    <text x="61" y="157">IDEA</text>
                    <text x="253" y="157">DEVELOP</text>
                    <text x="400" y="168">IN THE WORLD</text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </section>

        <section className={h.light} id="start" aria-labelledby="start-title">
          <div className={`shell ${h.section}`}>
            <h2 id="start-title" className={h.heading}>Where do you want to make progress?</h2>
            <div className={h.paths}>
              <article className={h.path}>
                <h3>Build or improve something</h3>
                <p>Launch a website, build a first version of a product, or make the tools you already use work together.</p>
                <a className={h.link} href="/solutions" data-cta="home-solutions">Explore solutions <Arrow /></a>
              </article>
              <article className={h.path}>
                <h3>Make a decision with your team</h3>
                <p>Use a workshop to decide what to build, buy or automate. Leave with priorities and a written action plan.</p>
                <a className={h.link} href="/solutions/strategy-innovation-workshops" data-cta="home-workshops">Explore strategy and AI workshops <Arrow /></a>
                <small>Half-day from $6,000 · Full-day from $10,000</small>
              </article>
            </div>
            <div className={h.industryLinks}>
              <span>Featured industries</span>
              <a className={h.link} href="/solutions/insurance">Insurance <Arrow /></a>
              <a className={h.link} href="/solutions/environmental-waste">Environmental + waste <Arrow /></a>
            </div>
          </div>
        </section>

        <section className={h.dark} id="work" aria-labelledby="work-title">
          <div className={`shell ${h.section}`}>
            <div className={h.sectionHead}>
              <h2 id="work-title" className={h.heading}>Selected <em>work.</em></h2>
              <a className={h.link} href="/work">See all work <Arrow /></a>
            </div>
            <div className={h.workGrid}>
              {work.map(project => (
                <a className={h.project} href={project.href} key={project.href}>
                  <div className={h.projectImage}>
                    <Image src={project.image} alt={project.alt} fill sizes="(max-width: 720px) calc(100vw - 32px), 33vw" />
                  </div>
                  <div className={h.projectCopy}>
                    <span className={h.projectType}>{project.type}</span>
                    <h3>{project.title}</h3>
                    <p>{project.outcome}</p>
                    <span className={h.link}>Read the case study <Arrow /></span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className={h.tinted} id="services" aria-labelledby="services-title">
          <div className={`shell ${h.section}`}>
            <h2 id="services-title" className={h.heading}>What we can help you build</h2>
            <div className={h.offerGrid}>
              {offers.map(offer => (
                <article className={h.offer} key={offer.title}>
                  <h3>{offer.title}</h3>
                  <p>{offer.summary}</p>
                  <a className={h.link} href={offer.href}>{offer.action} <Arrow down={offer.href === '#contact'} /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={h.light} id="about" aria-labelledby="about-title">
          <div className={`shell ${h.section}`}>
            <div className={h.aboutGrid} id="partners">
              <div>
                <h2 id="about-title" className={h.heading}>Small by design.</h2>
                <p>Work directly with Justin Mayer, WRKSTREAM’s founder. He brings in specialists when the job calls for them and stays involved from the first conversation through launch.</p>
                <a className={h.link} href="/about">Meet Justin and see how we work <Arrow /></a>
              </div>
              <dl className={h.proof} aria-label="Studio and founder experience">
                <div><dt>Years building products</dt><dd>20+</dd></div>
                <div><dt>Global product portfolio Justin led</dt><dd>$420M</dd></div>
                <div><dt>Venture exit</dt><dd>1</dd></div>
              </dl>
            </div>
            <details className={h.experience}>
              <summary>Experience across industries</summary>
              <dl>
                {experience.map(group => (
                  <div key={group.domain}>
                    <dt>{group.domain}</dt>
                    <dd>{group.brands.join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </details>
            <article className={h.venture} id="building">
              <div className={h.ventureCopy}>
                <span className="eyebrow">A WRKSTREAM venture</span>
                <h3>HarborIQ</h3>
                <p>We build and operate software that helps independent insurance agencies manage accounts and find new business.</p>
                <a className={h.link} href="/work/harboriq">See what we built <Arrow /></a>
              </div>
              <div className={h.ventureImage}>
                <Image src="/work/harboriq-packaging.jpg" alt="HarborIQ branded software box on a studio desk" fill sizes="(max-width: 720px) calc(100vw - 32px), 50vw" />
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className={h.footer} id="contact">
        <div className={`shell ${h.section}`}>
          <h2 className={h.heading}>What are you <em>building?</em></h2>
          <p>Tell us what you’re working on and where you’re stuck. We’ll talk through where to start.</p>
          <a className="button primary" data-cta="home-footer" {...bookProps}>{bookingLabel} <Arrow /></a>
          <div className={h.footerLinks}>
            <a href="/about">About WRKSTREAM</a>
            <a href="https://www.linkedin.com/in/cjustinmayer/" target="_blank" rel="noopener noreferrer">Justin Mayer on LinkedIn <Arrow /></a>
            <a href="https://www.linkedin.com/company/wrkstream/" target="_blank" rel="noopener noreferrer">WRKSTREAM on LinkedIn <Arrow /></a>
          </div>
          <div className={h.footerBottom}>
            <span><b>WRK</b>STREAM</span>
            <span className="eyebrow">© 2026 / Chicago</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

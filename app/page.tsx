'use client';

import { useRef } from 'react';
import h from './home.module.css';
import RotatingHeadline from './RotatingHeadline';

const Arrow = () => <span aria-hidden="true">↗</span>;
const BOOK = 'https://tidycal.com/cjmayer/15-minute-intro';
const bookProps = { href: BOOK, target: '_blank', rel: 'noopener noreferrer' };
const offers = [
  { n:'01', title:'Launch Something', line:'You have a business. Now it needs to look and operate like one.', items:['Website + positioning','Core brand system','Lead capture + calendar','Sales or pitch deck'], c:'orange', visual:<><div className="mini-browser"><b>MAKE IT REAL.</b><span>Positioning / website / systems</span><i /></div><div className="cursor-tag">LAUNCH →</div></> },
  { n:'02', title:'Build an MVP', line:'An idea is useful. A working version is better.', items:['Product definition','Interface + user flows','Working MVP','AI + integrations'], c:'lime', visual:<><div className="flow-node node-a">SKETCH</div><div className="flow-node node-b">FLOW</div><div className="flow-node node-c">PRODUCT</div><div className="flow-line" /></> },
  { n:'03', title:'Modernize the Business', line:'Your company has grown. Your technology may not have grown with it.', items:['Technology assessment','Workflow redesign','Automation + AI','Connected systems'], c:'blue', visual:<><div className="stack old"><i /><i /><i /><i /></div><div className="stack-arrow">→</div><div className="stack new"><strong>ONE SYSTEM</strong><i /><i /></div></> },
  { n:'04', title:'Create the Assets', line:'Sometimes the product is ready and the story isn’t.', items:['Product demos','Sales presentations','Motion + explainer video','Launch assets'], c:'cream', visual:<><div className="frame frame-a">16:9</div><div className="frame frame-b">DEMO</div><div className="play">▶</div></> },
];
// Company names supplied by Justin. Groups describe sectors, not employment roles.
const experience = [
  { domain: 'Industrial + environmental', brands: [
    { name: 'Honeywell' },
    { name: 'System Sensor' },
    { name: 'Rockwell Automation' },
    { name: 'Oasis Water Coolers' },
    { name: 'Pawnee Waste' },
  ] },
  { domain: 'Technology + software', brands: [
    { name: 'HP' }, { name: 'PTC' }, { name: 'Logitech' }, { name: 'GeoCam' },
  ] },
  { domain: 'Consumer + fitness', brands: [
    { name: 'Brunswick' }, { name: 'Life Fitness' }, { name: 'F45' },
  ] },
];

const work = [
  { type:'ADVISORY', title:'Enterprise AI Advisory', tags:'ENTERPRISE · STRATEGY · AI', outcome:'Reframed a multi-year AI program as a focused MVP that could prove value in weeks.', art:'advisory', href:'/work/enterprise-ai-advisory', image:'/work/ai-working-session.jpg', alt:'Representative AI strategy working session' },
  { type:'CLIENT WORK', title:'Sertler & Associates', tags:'INSURANCE · WEBSITE · SYSTEMS', outcome:'Turned a dated agency website into a multilingual, connected digital front door.', art:'launch', href:'/work/sertler-associates', image:'/work/sertler-website.jpg', alt:'Sertler & Associates website displayed on a laptop' },
  { type:'VENTURE', title:'HarborIQ', tags:'INSURANCE · SAAS · AI', outcome:'Built an AI-native operating platform for independent insurance agencies.', art:'harbor', href:'/work/harboriq', image:'/work/harboriq-dashboard.jpg', alt:'HarborIQ agency command center interface' },
  { type:'INTERACTIVE', title:'Universe Companion', tags:'ENTERTAINMENT · PRODUCT · INTERACTIVE', outcome:'Helped design a spoiler-safe companion that makes a sprawling story universe easier to explore.', art:'launch', href:'/work/universe-companion', image:'/work/universe-companion/showcase.jpg', alt:'Universe Companion interactive guide on a desktop monitor' },
  { type:'PATENT', title:'From Sketch to IP', tags:'HARDWARE · INDUSTRIAL DESIGN · IP', outcome:'Built an immersive product system that moved ideas through prototypes, patents, manufacturing, and market.', art:'patent', href:'/work/sketch-to-ip', image:'/work/inmovement/dt20-standing-desk.webp', alt:'InMovement desktop sit-to-stand workstation' },
  { type:'CLIENT WORK', title:'The Paddle House at Goose Hill', tags:'HOSPITALITY · BRAND · WEBSITE · CREATIVE', outcome:'Turned a heritage vacation rental into a destination brand built on hospitality, sport and community.', art:'launch', href:'/work/goose-hill', image:'/work/goose-hill/showcase.jpg', alt:'The Paddle House at Goose Hill website on a laptop' },
  { type:'PRODUCT', title:'Life Fitness Portfolio', tags:'FITNESS · HARDWARE · LEADERSHIP', outcome:'Led connected cardio and workplace wellness portfolios across a $420M global business.', art:'fitness', href:'/work/life-fitness', image:'/work/life-fitness-treadmill-poster.jpg', alt:'Life Fitness treadmill in motion' },
];

export default function Home() {
  const rail = useRef<HTMLDivElement>(null);
  const move = (dir:number) => {
    const el = rail.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = card ? card.getBoundingClientRect().width + gap : el.clientWidth;
    el.scrollBy({left:dir*step,behavior:'smooth'});
  };
  return <main className={h.page}>
    <nav className="nav shell" aria-label="Primary navigation"><a className="wordmark" href="#top" aria-label="WRKSTREAM home"><span>WRK</span>STREAM</a><div className="nav-links"><a href="/solutions">Solutions</a><a href="/work">Work</a><a href="/about">About</a><a href="#building">Ventures</a></div><a className="nav-cta" {...bookProps}>Book an intro call <Arrow /></a></nav>

    <section className={`hero shell ${h.hero}`} id="top">
      <div className={h.engineeringGrid} aria-hidden="true" />
      <div className="hero-meta eyebrow"><span>Product + venture studio</span><span>Chicago / working everywhere</span></div>
      <RotatingHeadline />
      <div className="hero-bottom">
        <div className="hero-intro"><p>Products, websites and connected systems for businesses ready to build, improve or grow.</p><div className="button-row"><a className="button primary" href="#start">Find your starting point <span>↓</span></a><a className="button ghost" data-cta="home-hero" {...bookProps}>Book a 15-minute intro <Arrow /></a></div></div>
        <div className={h.drawing} aria-hidden="true">
          <svg viewBox="0 0 560 210" fill="none">
            <g className={h.construction} stroke="currentColor"><path d="M28 40H532M28 170H532M75 20V190M280 20V190M485 20V190"/><path d="M69 34H81M75 28V40M479 164H491M485 158V170"/></g>
            <g className={h.trace}><path d="M75 105H180L205 80H280L305 105H388" stroke="currentColor" strokeWidth="2"/><circle cx="75" cy="105" r="6" fill="currentColor"/><path d="M280 55L305 80L280 105L255 80Z" stroke="currentColor" strokeWidth="1.5"/><path d="M388 67H488V143H388Z" stroke="currentColor" strokeWidth="1.5"/><path d="M400 81H476M400 94H444M400 109H455M400 129H428" stroke="currentColor"/><path d="M488 105H515" stroke="currentColor" strokeWidth="2"/><circle cx="520" cy="105" r="5" fill="currentColor"/></g>
            <g fill="currentColor" className={h.drawingLabels}><text x="50" y="157">IDEA</text><text x="247" y="157">DEVELOP</text><text x="400" y="168">IN THE WORLD</text></g>
          </svg>
        </div>
      </div>
    </section>

    <section className={h.start} id="start" aria-labelledby="start-title">
      <div className="shell">
        <div className={h.startHead}><p className="eyebrow">01 / Start with what matters now</p><h2 id="start-title">Where do you want<br/>to <em>make progress?</em></h2></div>
        <div className={h.paths}>
          <a href="/solutions" className={h.path} data-cta="home-solutions"><span className="eyebrow">Websites + software + systems</span><h3>Build what’s next.</h3><p>Launch a better digital presence, develop a useful product or connect the way your business runs.</p><span className={h.pathAction}>Explore solutions <Arrow /></span><small>For growing businesses and complex industries</small></a>
          <a href="/solutions/strategy-innovation-workshops" className={h.path} data-cta="home-workshops"><span className="eyebrow">Leadership teams</span><h3>Make the next decision.</h3><p>Bring your team together around AI, product or technology. Leave with priorities and an action plan.</p><span className={h.pathAction}>Explore working sessions <Arrow /></span><small>Half-day from $6,000 · Full-day from $10,000</small></a>
        </div>
        <div className={h.industryLinks}><span>Industry focus</span><a href="/solutions/insurance">Insurance <Arrow /></a><a href="/solutions/environmental-waste">Environmental + waste <Arrow /></a></div>
        <section className={h.experience} aria-labelledby="experience-title">
          <div className={h.experienceHead}><h3 id="experience-title">Experience across industries.</h3></div>
          {experience.map(group => <div className={h.experienceRow} key={group.domain}><h4>{group.domain}</h4><ul aria-label={group.domain}>{group.brands.map(brand => <li key={brand.name}>{brand.name}</li>)}</ul></div>)}
        </section>
      </div>
    </section>

    <section className="work-section" id="work"><div className="shell work-head"><div><div className="section-index eyebrow">02 / Selected work</div><h2>Things we’ve<br/><em>made real.</em></h2><a className="view-link" href="/work" style={{display:"inline-block",marginTop:18}}>See all work <Arrow /></a></div><div className="rail-controls"><button onClick={()=>move(-1)} aria-label="Previous projects">←</button><button onClick={()=>move(1)} aria-label="Next projects">→</button></div></div><div className="work-rail" ref={rail}>{work.map((w,i)=><a className="work-card" href={w.href || '#contact'} key={w.title}><div className={`work-art ${w.art} ${w.image ? 'has-image' : ''}`}>{w.image && <img className="work-real-image" loading="lazy" decoding="async" src={w.image} alt={w.alt}/>}<span className="work-num">0{i+1}</span><div className="artifact-mark">WRK/{w.type.slice(0,3)}</div>{!w.image && <div className="art-object"><i/><i/><i/></div>}</div><div className="work-card-copy"><div className="eyebrow">{w.type}</div><h3>{w.title}</h3><small>{w.tags}</small><p>{w.outcome}</p><span className="view-link">View project <Arrow /></span></div></a>)}</div></section>

    <section className="offers-section" id="services"><div className="shell offer-block"><div className="section-index eyebrow">03 / What we can help you build</div><div className="offer-intro"><h2>Let’s make it <em>real.</em></h2><p>We scope a focused engagement around the thing you need to launch, improve or put to work.</p></div></div><div className="offer-grid shell">{offers.map(o=><article className={`offer ${o.c}`} key={o.n}><div className="offer-count eyebrow">{o.n} / 04</div><div className="offer-art" aria-hidden="true">{o.visual}</div><h3>{o.title}</h3><p>{o.line}</p><ul>{o.items.map(i=><li key={i}>{i}</li>)}</ul><a href="#contact" aria-label={`Talk about ${o.title}`}>Talk about this <Arrow /></a></article>)}</div></section>

    <section className="discipline" id="about"><div className="shell discipline-block"><div className="section-index eyebrow">04 / How things get built</div><div className="discipline-grid"><div className="discipline-copy"><h2>Different products.<br/><em>Same discipline.</em></h2><p>Hardware taught us that every component matters. Software taught us that every system connects to another. Running businesses taught us that neither matters unless somebody wants what you built.</p><p>The medium changes. The work is still about understanding the problem, making smart tradeoffs, and getting the right thing into the real world.</p></div><div className="proof"><div><b>20+</b><span>years building products</span></div><div><b>$420M</b><span>product portfolio experience</span></div><div><b>01</b><span>venture exit</span></div><div><b>HW → AI</b><span>across physical + digital</span></div></div></div></div><div className="build-tape"><span>UNDERSTAND</span><i>→</i><span>DESIGN</span><i>→</i><span>BUILD</span><i>→</i><span>SHIP</span><i>→</i><span>LEARN</span></div></section>

    <section className="advisory"><div className="shell advisory-block"><div className="section-index eyebrow">05 / Enterprise advisory</div><div className="advisory-title"><p className="kicker">Leading something bigger?</p><h2>Some problems aren’t projects.<br/><em>They’re decisions.</em></h2></div><div className="advisory-grid"><div className="advisory-intro"><p>For established companies and leadership teams, WRKSTREAM provides focused advisory work around product, technology, AI, and innovation.</p><a className="button primary" href="/solutions/strategy-innovation-workshops">Explore the workshops <Arrow /></a></div><div className="advisory-list">{['Where should AI actually matter?','What should we build, buy, or automate?','Which opportunities are worth pursuing?','How do we turn strategy into execution?'].map((x,i)=><div key={x}><span>0{i+1}</span>{x}</div>)}</div><div className="workshop-card"><div className="status"><i/> FOCUSED ENGAGEMENT</div><h3>Executive<br/>working sessions</h3><p>Designed around a real business decision. Preparation, facilitation and a documented action plan.</p><small>Half-day from $6K<br/>Full-day from $10K</small></div></div></div></section>

    <section className="building" id="building"><div className="shell building-block"><div className="section-index eyebrow">06 / What we’re building</div><div className="building-head"><h2><span>We have our own</span><em>skin in the game.</em></h2><p>We don’t just advise companies on how to build products and businesses. We build and operate our own.</p></div></div><div className="shell venture-card"><div className="venture-copy"><div className="status"><i/> OPERATING</div><h3>HarborIQ</h3><p>An AI-native operating platform built for independent insurance agencies.</p><a href="/work/harboriq">Explore the venture <Arrow /></a></div><div className="venture-visual packaging"><img loading="lazy" decoding="async" src="/work/harboriq-packaging.jpg" alt="HarborIQ presented as a boxed software product on a studio desk"/></div></div></section>

    <section className="small" id="partners"><div className="shell small-block"><div className="section-index eyebrow">07 / How we work</div><div className="small-grid"><h2>Small by design.<br/><em>Strategic by default.</em></h2><div><p>Every engagement is led directly by an experienced operator. When a project needs more capability, we bring in trusted developers, designers, engineers, technologists, and creatives.</p><p>You get the flexibility of a larger team without getting handed off to one.</p></div></div></div><div className={`shell ${h.partnerNote}`}><span>Want to build with us?</span><a href="mailto:justin@wrkstream.com?subject=Build%20with%20WRKSTREAM">Join the partner network <Arrow /></a></div></section>

    <footer id="contact"><div className="footer-grid"/><div className="shell footer-inner"><div className="eyebrow">WRKSTREAM / Available for select projects</div><h2>What are you<br/><em>building?</em></h2><p>If it needs to become real, useful, sellable, or operational and you want help moving it forward, let’s talk.</p><a className="footer-cta" {...bookProps}>Book a 15-minute intro <Arrow /></a><a className="footer-cta-alt" href="mailto:justin@wrkstream.com?subject=Start%20a%20project">Or email justin@wrkstream.com <Arrow /></a><div className="footer-social"><a href="/about">About Justin + WRKSTREAM</a><a href="https://www.linkedin.com/in/cjustinmayer/" target="_blank" rel="noopener noreferrer">Justin Mayer on LinkedIn <Arrow /></a><a href="https://www.linkedin.com/company/wrkstream/" target="_blank" rel="noopener noreferrer">WRKSTREAM on LinkedIn <Arrow /></a></div><div className="footer-bottom"><span><b>WRK</b>STREAM</span><span>Product + venture studio</span><span>© 2026 / Chicago</span></div></div></footer>
  </main>;
}

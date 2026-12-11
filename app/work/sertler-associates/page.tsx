import type { Metadata } from 'next';
import styles from './project.module.css';

export const metadata: Metadata = {
  title: 'Sertler & Associates — WRKSTREAM',
  description: 'A multilingual website and connected lead system for a respected independent insurance agency.',
  openGraph: {
    title: 'Sertler & Associates — WRKSTREAM',
    description: 'A multilingual website and connected lead system for a respected independent insurance agency.',
    images: [{ url: '/work/sertler-website.jpg', width: 2752, height: 1536, alt: 'Sertler & Associates website displayed on a laptop' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sertler & Associates — WRKSTREAM',
    description: 'A multilingual website and connected lead system for a respected independent insurance agency.',
    images: ['/work/sertler-website.jpg'],
  },
};

const Arrow = () => <span aria-hidden="true">↗</span>;
const BOOK = 'https://tidycal.com/cjmayer/15-minute-intro';
const bookProps = { href: BOOK, target: '_blank', rel: 'noopener noreferrer' };

export default function SertlerProject() {
  return <main className={styles.page}>
    <nav className={styles.nav}>
      <a className={styles.wordmark} href="/"><span>WRK</span>STREAM</a>
      <a className={styles.back} href="/#work">← Selected work</a>
      <a className={styles.navCta} {...bookProps}>Book an intro call <Arrow /></a>
    </nav>

    <header className={styles.hero}>
      <div className={styles.meta}><span>Featured agency work / Insurance / Digital presence</span><span>Case 02</span></div>
      <div className={styles.heroGrid}>
        <div><p className={styles.kicker}>Sertler &amp; Associates</p><h1>A reputation this strong should <em>look the part.</em></h1></div>
        <div className={styles.intro}><p>A multilingual agency website built around the team’s strengths, connected to its systems and supported by search, analytics and an ongoing content plan.</p><a href="https://www.sdabrokers.com/" target="_blank" rel="noreferrer">View the live site <Arrow /></a></div>
      </div>

      <div className={styles.browser}><img fetchPriority="high" style={{display:'block',width:'100%',height:'auto'}} src="/work/sertler-website.jpg" alt="Sertler & Associates multilingual insurance website displayed on a laptop"/></div>
      <p className={styles.caption}>Sertler &amp; Associates / Live digital experience</p>
    </header>

    <section className={styles.section}>
      <div className={styles.label}>01 / The disconnect</div>
      <div className={styles.split}><h2>The business had earned trust.<br/><em>The website hadn’t.</em></h2><div><p>Sertler &amp; Associates had the reputation, relationships, and producer mindset of a high-performing independent agency. Its website told a different story.</p><p>The old presentation did little to show the team’s multilingual capabilities, strong reviews or fit for local customers. Inquiries also needed a clearer path into the agency’s workflow.</p></div></div>
      <div className={styles.beforeAfter}>
        <article><span>BEFORE</span><h3>A digital brochure</h3><ul><li>Team strengths underrepresented</li><li>No connection to agency systems</li><li>Multilingual capabilities underused</li><li>Manual lead handling</li></ul></article>
        <div className={styles.transform}>→</div>
        <article className={styles.after}><span>AFTER</span><h3>A connected front door</h3><ul><li>Modern, credible experience</li><li>Multilingual customer journeys</li><li>Structured lead capture</li><li>HarborIQ routing + assignment</li></ul></article>
      </div>
    </section>

    <section className={`${styles.section} ${styles.dark}`}>
      <div className={styles.label}>02 / The idea</div>
      <div className={styles.thesis}><h2>Don’t redesign the website.<br/><em>Connect the business.</em></h2><p>The agency already had a multilingual team, strong relationships and a reputation worth showing. We made those strengths central to the website, brought its reviews into the experience and connected inquiry handling to the systems behind it.</p></div>
      <div className={styles.flow}>
        {[['01','ATTRACT','A polished, current expression of the agency.'],['02','UNDERSTAND','Clear paths by need, service, and language.'],['03','CAPTURE','Structured forms that collect useful context.'],['04','ROUTE','HarborIQ assigns each lead to the right producer.']].map(([n,t,p])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{p}</p><i>→</i></article>)}
      </div>
    </section>

    <section className={styles.section}>
      <div className={styles.label}>03 / What we built</div>
      <div className={styles.deliverables}>
        <div><p className={styles.kicker}>One connected engagement</p><h2>Brand expression.<br/>Website.<br/><em>Operating workflow.</em></h2></div>
        <div className={styles.list}>{['Positioning around the agency’s strengths','Responsive website + review visibility','Five-language customer journeys','Search + AI discoverability foundations','Google + Bing search setup','Analytics + performance measurement','Quote forms + HarborIQ routing','Content priorities + ongoing review'].map((x,i)=><div key={x}><span>0{i+1}</span>{x}</div>)}</div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.evidence}`} id="early-results" aria-labelledby="evidence-title">
      <div className={styles.label}>Early results / Search + AI discovery</div>
      <div className={styles.evidenceGrid}>
        <div>
          <h2 id="evidence-title">The data pointed<br/><em>to trucking.</em></h2>
          <p>The old site wasn’t really being tracked, so there was little to go on. With search and analytics in place, the agency can see what people are looking for and where to focus next.</p>
          <p className={styles.evidenceSource}>Early observations from Search Console and consented GA4 data, reviewed December 2026.</p>
        </div>
        <div className={styles.searchFinding}>
          <span>Topic of an observed Russian-language search</span>
          <h3>Trucking company insurance in Chicago.<br/><em>In Russian.</em></h3>
          <p>Google surfaced Sertler for a search that matched its location, a commercial niche and one of the languages its team speaks.</p>
          <div className={styles.referralFinding}>
            <b>ChatGPT is also sending visitors.</b>
            <p>GA4 recorded visits referred from ChatGPT, adding an early AI discovery signal alongside traditional search.</p>
          </div>
        </div>
      </div>
      <div className={styles.nextSteps}>
        <h3>What happens next is grounded in what we learned.</h3>
        <ul>
          <li><b>Content that answers real questions</b><span>Trucking content and customer questions developed into useful articles across the agency’s five languages.</span></li>
          <li><b>More of the team’s strengths online</b><span>A plan for team videos and new reviews that keep the agency’s experience visible.</span></li>
          <li><b>A focused outreach pilot</b><span>Qualified business leads that complement the team’s in-person relationships in Chicagoland.</span></li>
        </ul>
      </div>
    </section>

    <section className={styles.result}>
      <div className={styles.label}>04 / The result</div>
      <div className={styles.resultGrid}><h2>Now the experience reflects the agency behind it.</h2><div><p>The new site is live in five languages, connected to HarborIQ and ready to route inquiries to the right producer. Search and analytics now give the team evidence to guide the next improvement, while the website reflects the agency’s real-world strengths.</p><a href="https://www.sdabrokers.com/" target="_blank" rel="noreferrer">Visit Sertler &amp; Associates <Arrow /></a></div></div>
      <blockquote>“WRKSTREAM gave us more than a new website. They helped us present the agency the way we wanted and connected it to how we actually handle new business across our languages, our people, and our systems.”<small>Andy Sertler / President, Sertler &amp; Associates</small></blockquote>
    </section>

    <footer className={styles.footer}>
      <p className={styles.kicker}>Need more than a new website?</p><h2>Let’s connect the <span>business.</span></h2>
      <a {...bookProps}>Book a 15-minute intro <Arrow /></a><a className={styles.altCta} href="mailto:justin@wrkstream.com?subject=Modernize%20my%20business">Or email justin@wrkstream.com <Arrow /></a>
      <div><b><span>WRK</span>STREAM</b><small>Product + venture studio / Chicago</small></div>
    </footer>
  </main>;
}

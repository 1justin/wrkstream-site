import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SITE_URL } from '../solutions/config';
import { ClosingCta, JsonLd, SolutionsNav, breadcrumbs, pageMeta } from '../solutions/components/chrome';
import { visibleArticles } from '../insights/articles';
import { CardGrid } from '../insights/components';
import s from '../solutions/solutions.module.css';
import i from '../insights/insights.module.css';

const PATH = '/resources';
const TITLE = 'Resources for Technology Decisions | WRKSTREAM';
const DESCRIPTION = 'Compare software, see what we’ve built and learn how other businesses handle the technology work behind growth.';
export const metadata = pageMeta(PATH, TITLE, DESCRIPTION);
export const revalidate = 900;

export default function ResourcesPage() {
  const articles = visibleArticles();
  if (!articles.length) notFound();
  const insurance = articles.filter((a) => a.industry === 'insurance').slice(0, 3);

  return (
    <main className={s.page}>
      <SolutionsNav cta="resources-nav" />
      <header className={i.hero}>
        <h1>Practical answers for the technology decisions you own.</h1>
        <p className={i.heroLead}>Compare software, explore what we’ve built and see how other businesses handle the work behind growth.</p>
      </header>

      <section className={i.band} aria-labelledby="newest-title">
        <div className={i.bandHead}><h2 id="newest-title">Newest</h2><Link href="/insights">All insights</Link></div>
        <CardGrid articles={articles.slice(0, 5)} leadFirst />
      </section>

      {insurance.length > 0 && (
        <section className={i.band} aria-labelledby="insurance-title">
          <div className={i.bandHead}><h2 id="insurance-title">For insurance agencies</h2><Link href="/resources/insurance">See the collection</Link></div>
          <CardGrid articles={insurance} />
        </section>
      )}

      <section className={i.band} aria-labelledby="work-title">
        <div className={i.bandHead}><h2 id="work-title">Inside the work</h2><Link href="/work">All work</Link></div>
        <p className={i.bandNote}>What we delivered, for whom and what changed. Start with a five-language agency website connected to HarborIQ, or the product itself.</p>
        <ul className={i.tasks}>
          <li><Link href="/work/sertler-associates">Sertler &amp; Associates</Link></li>
          <li><Link href="/work/harboriq">HarborIQ</Link></li>
          <li><Link href="/work/enterprise-ai-advisory">Enterprise AI advisory</Link></li>
        </ul>
      </section>

      <ClosingCta kicker="Rather talk it through?" title={<>Bring us the <em>decision.</em></>} body="Tell us what you’re choosing between and when you need to decide. We’ll tell you how we’d approach it." cta="resources-footer" ctaLabel="Book a 15-minute intro" emailSubject="" />
      <JsonLd nodes={[
        { '@type': 'CollectionPage', name: 'WRKSTREAM Resources', url: `${SITE_URL}${PATH}`, description: DESCRIPTION },
        breadcrumbs([['Home', '/'], ['Resources', PATH]]),
      ]} />
    </main>
  );
}

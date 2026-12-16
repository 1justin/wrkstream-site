import { notFound } from 'next/navigation';
import { SITE_URL } from '../solutions/config';
import { ClosingCta, JsonLd, SolutionsNav, breadcrumbs, pageMeta } from '../solutions/components/chrome';
import { articlePath, liveArticles, visibleArticles } from './articles';
import { CardGrid, Crumbs } from './components';
import s from '../solutions/solutions.module.css';
import i from './insights.module.css';

const PATH = '/insights';
const TITLE = 'Insights: Technology Advice and Software Comparisons | WRKSTREAM';
const DESCRIPTION = 'Plain-English advice and software comparisons for owners making technology decisions, from the team that builds HarborIQ.';
export const metadata = pageMeta(PATH, TITLE, DESCRIPTION);
export const revalidate = 900;

export default function InsightsIndex() {
  const articles = visibleArticles();
  // No empty library on the live site.
  if (!articles.length) notFound();

  return (
    <main className={s.page}>
      <SolutionsNav cta="insights-nav" />
      <header className={i.hero}>
        <Crumbs items={[['Resources', '/resources'], ['Insights']]} />
        <h1>Advice and comparisons.</h1>
        <p className={i.heroLead}>Answers to the technology questions owners ask us most, with the tests, numbers and trade-offs we’d want before deciding.</p>
      </header>
      <section className={i.band} aria-label="All insights">
        <CardGrid articles={articles} leadFirst />
      </section>
      <ClosingCta kicker="Have a question we haven’t answered?" title={<>Ask us <em>directly.</em></>} body="Fifteen minutes is usually enough to tell you whether we can help and what we’d look at first." cta="insights-footer" ctaLabel="Book a 15-minute intro" emailSubject="" />
      <JsonLd nodes={[
        { '@type': 'CollectionPage', name: 'WRKSTREAM Insights', url: `${SITE_URL}${PATH}`, description: DESCRIPTION, mainEntity: { '@type': 'ItemList', itemListElement: liveArticles().map((a, n) => ({ '@type': 'ListItem', position: n + 1, url: `${SITE_URL}${articlePath(a)}` })) } },
        breadcrumbs([['Home', '/'], ['Resources', '/resources'], ['Insights', PATH]]),
      ]} />
    </main>
  );
}

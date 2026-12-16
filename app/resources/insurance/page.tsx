import { notFound } from 'next/navigation';
import { BOOKING, SITE_URL } from '../../solutions/config';
import { ClosingCta, JsonLd, SolutionsNav, breadcrumbs, pageMeta } from '../../solutions/components/chrome';
import { visibleArticles, type ArticleMeta } from '../../insights/articles';
import { CardGrid, Crumbs } from '../../insights/components';
import s from '../../solutions/solutions.module.css';
import i from '../../insights/insights.module.css';

const PATH = '/resources/insurance';
const TITLE = 'Technology Resources for Independent Insurance Agencies | WRKSTREAM';
const DESCRIPTION = 'Guides and comparisons for independent P&C agencies: choosing an AMS or CRM, getting found online and turning website visits into quoted accounts.';
export const metadata = pageMeta(PATH, TITLE, DESCRIPTION);
export const revalidate = 900;

// Grouped by the job the owner is trying to get done. A group with nothing
// published yet is skipped.
const TASKS: { id: string; label: string; title: string; match: (a: ArticleMeta) => boolean }[] = [
  { id: 'choose', label: 'Choose a system', title: 'Choose a system', match: (a) => a.topics.some((t) => ['AMS', 'CRM', 'Software selection'].includes(t)) },
  { id: 'leads', label: 'Generate better leads', title: 'Get found and generate better leads', match: (a) => a.topics.some((t) => ['Search', 'Websites', 'Lead generation'].includes(t)) },
  { id: 'plan', label: 'See where we stand', title: 'See where your technology stands', match: (a) => a.topics.includes('Technology planning') },
  { id: 'run', label: 'Run the agency', title: 'Run the agency day to day', match: (a) => a.topics.some((t) => ['AI', 'Carriers', 'Operations'].includes(t)) },
];

export default function InsuranceCollection() {
  const articles = visibleArticles().filter((a) => a.industry === 'insurance');
  if (!articles.length) notFound();
  const groups = TASKS.map((t) => ({ ...t, items: articles.filter(t.match) })).filter((g) => g.items.length);

  return (
    <main className={s.page}>
      <SolutionsNav href={BOOKING.agency} cta="resources-insurance-nav" />
      <header className={i.hero}>
        <Crumbs items={[['Resources', '/resources'], ['Insurance agencies']]} />
        <h1>What are you trying to fix at your agency?</h1>
        <ul className={i.tasks}>{groups.map((g) => <li key={g.id}><a href={`#${g.id}`}>{g.label}</a></li>)}</ul>
      </header>

      {groups.map((g) => (
        <section key={g.id} id={g.id} className={i.band} aria-labelledby={`${g.id}-title`}>
          <div className={i.bandHead}><h2 id={`${g.id}-title`}>{g.title}</h2></div>
          <CardGrid articles={g.items} />
        </section>
      ))}

      <ClosingCta kicker="Want someone to carry it through?" title={<>We’ll help you choose it and <em>get your team using it.</em></>} body="Bring us your renewal deadline, your shortlist and the tasks taking too long. We’ll work through the options with your staff." href={BOOKING.agency} cta="resources-insurance-footer" ctaLabel="Book an agency conversation" emailSubject="" />
      <JsonLd nodes={[
        { '@type': 'CollectionPage', name: 'Resources for independent insurance agencies', url: `${SITE_URL}${PATH}`, description: DESCRIPTION },
        breadcrumbs([['Home', '/'], ['Resources', '/resources'], ['Insurance agencies', PATH]]),
      ]} />
    </main>
  );
}

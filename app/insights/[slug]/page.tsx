import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SITE_URL } from '../../solutions/config';
import { ClosingCta, JsonLd, ORG_ID, SolutionsNav, breadcrumbs, pageMeta } from '../../solutions/components/chrome';
import { ARTICLES, AUTHORS, articlePath, formatDate, getArticle, isLive, isVisible, previewBadge } from '../articles';
import { CTAS, CardGrid, Crumbs, Cta } from '../components';
import Contents from '../Contents';
import { BODIES } from '../content';
import s from '../../solutions/solutions.module.css';
import i from '../insights.module.css';

// Re-checked every 15 minutes, so a scheduled article goes live on its date
// (and returns "not found" before it) without a deploy.
export const revalidate = 900;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a || !isVisible(a)) return {};
  return {
    ...pageMeta(articlePath(a), a.seoTitle, a.description),
    // A preview of an unpublished piece must never be indexed.
    ...(!isLive(a) && { robots: { index: false, follow: false } }),
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getArticle(slug);
  const Body = BODIES[slug];
  if (!a || !Body || !isVisible(a)) notFound();

  const author = AUTHORS[a.author];
  const path = articlePath(a);
  const badge = previewBadge(a);
  const related = a.related.map(getArticle).filter((r) => r !== undefined).filter(isVisible).slice(0, 3);
  const cta = CTAS[a.cta];

  return (
    <main className={s.page}>
      <SolutionsNav cta={`article-${a.id}-nav`} />

      <article className={i.article}>
        <header className={i.articleHead}>
          <Crumbs items={[['Resources', '/resources'], ['Insights', '/insights'], [a.format]]} />
          <p className={i.articleMeta}>{a.format} · {a.topics.join(' · ')}{badge && <span className={i.badge}>{badge}</span>}</p>
          <h1>{a.title}</h1>
          <p className={i.dek}>{a.dek}</p>
          <p className={i.byline}>
            <span>By <Link href={author.url}>{author.name}</Link>, {author.role}</span>
            <span>Published <time dateTime={a.publishAt}>{formatDate(a.publishAt)}</time></span>
            {a.reviewedAt && <span>Reviewed <time dateTime={a.reviewedAt}>{formatDate(a.reviewedAt)}</time></span>}
            <span>{a.minutes} min read</span>
          </p>
          {a.disclosure && <p className={i.disclosure}>{a.disclosure}</p>}
        </header>

        <div className={i.layout}>
          <div>
            <div className={i.prose} id="article-body"><Body /></div>
            <p className={i.authorBox}>
              <b>{author.name}</b> {author.bio} <Link href={author.url}>More about {author.name.split(' ')[0]}</Link>
            </p>
          </div>
          <aside className={i.rail} aria-label="Contents and next step">
            <Contents target="article-body" />
            <Cta article={a.slug} placement={`article-${a.id}-rail`} />
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className={i.band} aria-labelledby="related-title">
          <div className={i.bandHead}><h2 id="related-title">Keep reading</h2><Link href="/insights">All insights</Link></div>
          <CardGrid articles={related} />
        </section>
      )}

      <ClosingCta
        kicker="Start with a 15-minute conversation"
        title={<>{cta.closing}<em>.</em></>}
        body="Tell us what you’re working on, where you’re stuck and what needs to happen next."
        cta={`article-${a.id}-footer`}
        ctaLabel="Book a 15-minute intro"
        emailSubject=""
      />

      <JsonLd nodes={[
        {
          '@type': 'Article',
          '@id': `${SITE_URL}${path}#article`,
          headline: a.title,
          description: a.description,
          url: `${SITE_URL}${path}`,
          mainEntityOfPage: `${SITE_URL}${path}`,
          datePublished: a.publishAt,
          dateModified: a.reviewedAt ?? a.publishAt,
          inLanguage: 'en-US',
          author: { '@id': author.personId },
          publisher: { '@id': ORG_ID },
          keywords: a.topics.join(', '),
        },
        breadcrumbs([['Home', '/'], ['Resources', '/resources'], ['Insights', '/insights'], [a.title, path]]),
      ]} />
    </main>
  );
}

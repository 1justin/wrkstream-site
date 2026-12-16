import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CHECKED, CHECKED_LABEL, DIRECTORY_PATH, directoryIsPublic, products, productPath, relatedIntegrations } from '../data';
import { connectivity, connectivitySources } from '../connectivity';
import s from '../directory.module.css';

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find(p => p.slug === slug);
  if (!p) return { title: 'Product not found | ATI' };
  return { title: `${p.name}: pricing and workflow research | ATI by WRKSTREAM`, description: p.summary, alternates: { canonical: productPath(p) }, ...(!directoryIsPublic() && { robots: { index: false, follow: false } }) };
}
const dollars = (n: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: Number.isInteger(n) ? 0 : 2 }).format(n);

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = products.find(p => p.slug === slug);
  if (!p) notFound();
  const connections = relatedIntegrations(p);
  const connectionProfile = connectivity[p.id];
  const allSources = [...new Map([...p.sources, ...connectivitySources(connectionProfile)].map(source => [source.url, source])).values()];
  const related = products.filter(x => x.need === p.need && x.id !== p.id);
  return <main id="directory-content">
    <header className={s.productHero}>
      <nav className={s.crumbs} aria-label="Breadcrumb"><Link href={DIRECTORY_PATH}>ATI directory</Link><span aria-hidden="true">/</span><span>{p.name}</span></nav>
      <div><p className={s.eyebrow}>{p.category}</p><h1>{p.name}</h1><p className={s.productLead}>{p.summary}</p>{p.owned && <p className={s.ownership}>Ownership disclosure: HarborIQ is a WRKSTREAM product.</p>}</div>
      <dl className={s.productFacts}><div><dt>Product focus</dt><dd>{p.insurance ? 'Insurance-specific' : 'General-purpose'}</dd></div><div><dt>Company / brand parent</dt><dd>{p.parent}</dd></div><div><dt>Sources checked</dt><dd><time dateTime={CHECKED}>{CHECKED_LABEL}</time></dd></div><div><dt>Official website</dt><dd><a href={p.official} target="_blank" rel="noopener noreferrer">Visit {p.name}<span className={s.srOnly}> (opens in a new tab)</span></a></dd></div></dl>
    </header>
    <nav className={s.jumpNav} aria-label="Product sections"><a href="#use">Use and fit</a><a href="#pricing">Pricing</a><a href="#integrations">Integrations</a><a href="#sources">Sources</a></nav>
    <div className={s.detailGrid}>
      <div>
        <section id="use" className={s.detailSection} aria-labelledby="use-title"><p className={s.sectionLabel}>Use and fit</p><h2 id="use-title">Where it could fit.</h2><p>{p.use}</p><h3>Who it may suit</h3><p>{p.fit}</p><p className={s.smallNote}>Research interpretation. Customer outcomes and your configuration have not been tested.</p><div className={s.limit}><h3>Keep in mind</h3><p>{p.limits}</p></div></section>

        <section id="pricing" className={s.detailSection} aria-labelledby="pricing-title"><p className={s.sectionLabel}>Pricing</p><h2 id="pricing-title">What the public offer says.</h2>
          {p.prices.length ? <>
            <div className={s.tableScroll} role="region" aria-label={`${p.name} published prices`} tabIndex={0}><table className={s.priceTable}><caption>Reviewed offers in USD. Base subscription or service amounts.</caption><thead><tr><th scope="col">Plan / service</th><th scope="col">Amount</th><th scope="col">Billing and conditions</th></tr></thead><tbody>{p.prices.map(r => <tr key={r.plan}><th scope="row">{r.plan}</th><td><strong>{dollars(r.amount)}</strong><span>per {r.unit}</span></td><td>{r.basis}{r.note && <small>{r.note}</small>}<a href={r.source.url} target="_blank" rel="noopener noreferrer">{r.calculated ? 'Source for calculation' : 'Pricing source'}<span className={s.srOnly}> for {r.plan} (opens in a new tab)</span></a></td></tr>)}</tbody></table></div>
          </> : <div className={s.unverified}><h3>Price not verified in this pilot.</h3><p>This is an evidence gap. It does not establish that pricing is hidden or unavailable.</p><a href={p.official} target="_blank" rel="noopener noreferrer">Check the official product site<span className={s.srOnly}> (opens in a new tab)</span></a></div>}
          <div className={s.limit}><h3>Before budgeting</h3><p>{p.priceLimits}</p></div><p className={s.smallNote}>No final pricing-transparency rating is assigned. Disclosure, affordability and product quality are different questions.</p>
        </section>

        <section id="integrations" className={s.detailSection} aria-labelledby="integrations-title"><p className={s.sectionLabel}>Integrations and developer access</p><h2 id="integrations-title">How it connects.</h2>
          <p>{connectionProfile.summary}</p>
          <dl className={s.capabilities}>{([
            ['API access', connectionProfile.api],
            ['MCP support', connectionProfile.mcp],
          ] as const).map(([label, capability]) => <div key={label}><dt>{label}<span>{capability.status}</span></dt><dd><p>{capability.detail}</p>{capability.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">{source.title}<span className={s.srOnly}> (opens in a new tab)</span></a>)}</dd></div>)}</dl>
          <p className={s.smallNote}>An API lets software exchange data. MCP lets an AI assistant use a tool’s available functions. “Not established” means the reviewed sources did not answer the question; it does not mean the capability is absent.</p>
          <h3>Connection examples</h3>
          <ul className={s.connectionExamples}>{connectionProfile.connections.map(connection => <li key={connection.name}><div><h4>{connection.name}</h4><span>{connection.route}</span></div><p>{connection.detail}</p><a href={connection.source.url} target="_blank" rel="noopener noreferrer">{connection.source.title}<span className={s.srOnly}> (opens in a new tab)</span></a></li>)}</ul>
          <div className={s.limit}><h3>Check your setup</h3><p>{connectionProfile.setup}</p></div>
          <p className={s.smallNote}>Selected examples from public vendor documentation, not an exhaustive integration catalog. Availability, permissions and successful execution have not been tested in an agency account.</p>
          {connections.length > 0 && <div className={s.workflowChecks}><h3>Closer workflow checks</h3><p className={s.smallNote}>These checks examine specific agency workflows in more detail.</p>{connections.map(c => <article key={c.id} className={s.connection}><h4>{c.name}</h4><p className={s.connectionType}>{c.mechanism}</p><h5>Documented support</h5><p>{c.supported}</p><h5>Still needs verification</h5><p>{c.unresolved}</p><p className={s.smallNote}>Public documentation reviewed. No authenticated workflow test performed.</p><ul className={s.sourceLinks}>{c.sources.map(src => <li key={src.url}><a href={src.url} target="_blank" rel="noopener noreferrer">{src.title}<span className={s.srOnly}> (opens in a new tab)</span></a></li>)}</ul></article>)}</div>}
        </section>

        <section id="sources" className={s.detailSection} aria-labelledby="sources-title"><p className={s.sectionLabel}>Evidence</p><h2 id="sources-title">Go to the source.</h2><p>See the vendor documentation behind this profile.</p><ul className={s.sources}>{allSources.map(src => <li key={src.url}><a href={src.url} target="_blank" rel="noopener noreferrer">{src.title}<span className={s.srOnly}> (opens in a new tab)</span></a><span>{new URL(src.url).hostname}</span></li>)}</ul><p className={s.smallNote}>Stable research record: {p.id}. <Link href={`${DIRECTORY_PATH}#research-method`}>Read the research method</Link>.</p></section>
      </div>
      <aside className={s.sideNote} aria-label="Agency decision support"><p className={s.eyebrow}>Your next step</p><h2>Start with the work<br />you need done.</h2><p>A feature list cannot tell you whether this is the right next purchase for your agency.</p><Link href="/agency-technology-index" className={s.primary}>Take the free assessment</Link><Link href="/solutions/insurance" className={s.textLink}>Explore agency support</Link><div><h3>Ask before you buy</h3><ul><li>What will the full first year cost?</li><li>Who owns the work after a lead arrives?</li><li>Can we see our exact workflow demonstrated?</li></ul></div></aside>
    </div>
    <section className={s.related} aria-labelledby="related-title"><div><p className={s.eyebrow}>Keep researching</p><h2 id="related-title">{related.length ? 'Other products for this need' : 'Explore the directory'}</h2><p>Shared categories do not establish equivalent functionality.</p></div><div>{related.length ? related.map(other => <Link key={other.id} href={productPath(other)}>{other.name}<span>{other.category}</span></Link>) : <Link href={DIRECTORY_PATH}>Browse all products<span>Agency software and general-purpose tools</span></Link>}</div></section>
  </main>;
}

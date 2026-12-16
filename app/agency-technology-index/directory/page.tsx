import Link from 'next/link';
import { DIRECTORY_PATH, filterProducts, needs, productPath } from './data';
import s from './directory.module.css';

type Params = { q?: string | string[]; need?: string | string[]; scope?: string | string[] };
const single = (value: string | string[] | undefined) => typeof value === 'string' ? value.slice(0, 120) : '';

export default async function DirectoryPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const q = single(params.q);
  const needValue = single(params.need);
  const need = needs.some(n => n.value === needValue) ? needValue : '';
  const scopeValue = single(params.scope);
  const scope = ['insurance', 'general'].includes(scopeValue) ? scopeValue : '';
  const results = filterProducts(q, need, scope);
  const filtered = Boolean(q || need || scope);
  return <main id="directory-content">
    <header className={s.hero}>
      <div className={s.eyebrow}>For independent insurance agencies</div>
      <h1>Agency Technology Index</h1>
      <p className={s.lead}>Understand the tools before you add another one.</p>
      <div className={s.heroCard}>
        <p>Compare what tools do, what they cost and how they connect.</p>
        <Link href="/agency-technology-index" className={s.textLink}>Start the free assessment</Link>
      </div>
    </header>

    <section className={s.directory} aria-labelledby="products-heading">
      <div className={s.sectionHead}><h2 id="products-heading">Find a tool for the work.</h2><a href="#research-method">About the evidence</a></div>
      <form method="get" action={DIRECTORY_PATH} className={s.filters} role="search" aria-label="Filter products">
        <div className={s.searchField}><label htmlFor="product-search">Search products or capabilities</label><input id="product-search" name="q" type="search" defaultValue={q} placeholder="Try HawkSoft, CRM or video" maxLength={120} /></div>
        <div><label htmlFor="need-filter">What do you need to do?</label><select id="need-filter" name="need" defaultValue={need}><option value="">All agency needs</option>{needs.map(n => <option key={n.value} value={n.value}>{n.label}</option>)}</select></div>
        <div><label htmlFor="scope-filter">Product focus</label><select id="scope-filter" name="scope" defaultValue={scope}><option value="">Insurance and general tools</option><option value="insurance">Insurance-specific</option><option value="general">General-purpose</option></select></div>
        <button type="submit" className={s.apply}>Apply filters</button>
      </form>
      <div className={s.resultsLine}>
        <p role="status">{filtered && (results.length ? 'Showing matching products' : 'No matching products')}</p>
        {filtered && <Link href={DIRECTORY_PATH} className={s.textLink}>Clear filters</Link>}
      </div>
      <div className={s.columnLabels} aria-hidden="true"><span>Product</span><span>Product focus</span><span>What it helps with</span><span>Published cost</span></div>
      <div className={s.productList}>
        {results.map(p => <article key={p.id} className={s.productRow}>
          <div><h3><Link href={productPath(p)}>{p.name}</Link></h3></div>
          <div className={s.rowFocus}><span className={s.mobileLabel}>Product focus</span><p>{p.insurance ? 'Insurance-specific' : 'General-purpose'}</p>{p.owned && <small>A WRKSTREAM product</small>}</div>
          <div className={s.rowDescription}><p>{p.summary}</p><Link href={productPath(p)} className={s.profileLink}>View product research<span className={s.srOnly}> for {p.name}</span></Link></div>
          <div className={s.rowPrice}><span className={s.mobileLabel}>Published cost</span><p className={p.prices.length ? s.price : s.unknownPrice}>{p.priceSummary}</p><p>{p.priceContext}</p></div>
        </article>)}
        {!results.length && <div className={s.empty}><h3>No products match these filters.</h3><p>Try a product name, a broader agency need, or include general-purpose tools.</p><Link className={s.primary} href={DIRECTORY_PATH}>Show all products</Link></div>}
      </div>
    </section>

    <section className={s.method} id="research-method" aria-labelledby="method-heading">
      <div><p className={s.eyebrow}>How to read the index</p><h2 id="method-heading">Useful facts.<br />Visible limits.</h2><p>The index covers a selection of tools used by independent insurance agencies. Use it to explore options and questions to ask before making a change.</p></div>
      <div className={s.methodBody}>
        <h3>Research and updates</h3><p>We first researched the index in the second half of 2026. We plan to update it periodically as we review sources. Coverage is selective and products are listed alphabetically.</p>
        <h3>Compare the bill, not just the headline</h3><p>A monthly equivalent can require annual payment. Listed base prices may exclude usage, tax, migration and connected products. “Not verified” means this pilot has not established the amount.</p>
        <h3>Understand how the tools connect</h3><p>Each product page covers documented connection options, API access and MCP support for AI assistants. Direct connections, middleware and file imports are identified separately. Three deeper workflow checks describe supported records, direction and unresolved details. Account-level behavior has not been tested.</p>
        <p className={s.methodDisclosure}>WRKSTREAM owns HarborIQ. It receives the same evidence treatment as the other products. Private competitor notes, customer information and meeting transcripts are excluded.</p>
      </div>
    </section>
  </main>;
}

import type { Metadata } from 'next';
import CaseStudy from '../components/CaseStudy';
import { getCase } from '../projects';
import { pageMeta } from '../../solutions/components/chrome';

const p = getCase('universe-companion')!;

export const metadata: Metadata = pageMeta(`/work/${p.slug}`, p.seo.title, p.seo.description, { url: p.seo.og, width: 1200, height: 630, alt: p.hero.alt });

export default function UniverseCompanionPage() {
  return <CaseStudy p={p} />;
}

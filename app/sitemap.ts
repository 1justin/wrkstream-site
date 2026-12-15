import type { MetadataRoute } from 'next';
import { CASES } from './work/projects';

// Add new public pages here. www is canonical: the apex redirects to it.
const paths = [
  '/',
  '/about',
  '/agency-technology-index',
  '/solutions',
  '/solutions/insurance',
  '/solutions/insurance/partners',
  '/solutions/business-assessment',
  '/solutions/strategy-innovation-workshops',
  '/solutions/environmental-waste',
  '/solutions/senior-living',
  '/solutions/digital-experiences',
  '/work',
  ...CASES.map((p) => `/work/${p.slug}`),
  '/work/enterprise-ai-advisory',
  '/work/harboriq',
  '/work/life-fitness',
  '/work/sertler-associates',
  '/work/sketch-to-ip',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `https://www.wrkstream.com${path}` }));
}

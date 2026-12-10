import type { MetadataRoute } from 'next';

// Add new public pages here. www is canonical: the apex redirects to it.
const paths = [
  '/',
  '/solutions',
  '/solutions/insurance',
  '/solutions/insurance/partners',
  '/solutions/business-assessment',
  '/solutions/strategy-innovation-workshops',
  '/solutions/environmental-waste',
  '/solutions/senior-living',
  '/work/enterprise-ai-advisory',
  '/work/harboriq',
  '/work/life-fitness',
  '/work/sertler-associates',
  '/work/sketch-to-ip',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `https://www.wrkstream.com${path}` }));
}

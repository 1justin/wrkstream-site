import type { MetadataRoute } from 'next';
import { articlePath, liveArticles } from './insights/articles';
import { CASES } from './work/projects';
import { DIRECTORY_PATH, directoryIsPublic, productPath, products } from './agency-technology-index/directory/data';

// Re-read hourly so an article joins the sitemap on its publish date.
export const revalidate = 3600;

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
  // Only published articles. Scheduled and draft pieces stay out until live,
  // and the Resources pages are listed only once there is something on them.
  const articles = liveArticles();
  const resources = articles.length ? ['/resources', '/resources/insurance', '/insights'] : [];
  const directory = directoryIsPublic() ? [DIRECTORY_PATH, ...products.map(productPath)] : [];
  return [
    ...[...paths, ...resources, ...directory].map((path) => ({ url: `https://www.wrkstream.com${path}` })),
    ...articles.map((a) => ({ url: `https://www.wrkstream.com${articlePath(a)}`, lastModified: new Date(a.reviewedAt ?? a.publishAt) })),
  ];
}

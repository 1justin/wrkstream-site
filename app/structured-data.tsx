// Tells search engines and AI answers who WRKSTREAM and its founder are.
// Keep these facts in step with what the pages say.
const SITE = 'https://www.wrkstream.com';

const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'WRKSTREAM',
      url: `${SITE}/`,
      description: 'Chicago-based product and venture studio helping businesses grow and put technology to work through agency growth programs, AI workshops, advisory and practical implementation.',
      email: 'justin@wrkstream.com',
      address: { '@type': 'PostalAddress', addressLocality: 'Chicago', addressRegion: 'IL', addressCountry: 'US' },
      founder: { '@id': `${SITE}/#justin-mayer` },
      sameAs: ['https://www.linkedin.com/company/wrkstream/'],
      mainEntityOfPage: { '@id': `${SITE}/about#webpage` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE}/#justin-mayer`,
      name: 'Justin Mayer',
      jobTitle: 'Founder',
      url: `${SITE}/about#justin-mayer`,
      description: 'Justin Mayer is the Chicago-based founder of WRKSTREAM. His work includes product and technology advisory, fractional leadership, workshops, websites, software and connected systems.',
      worksFor: { '@id': `${SITE}/#organization` },
      sameAs: ['https://www.linkedin.com/in/cjustinmayer/'],
    },
  ],
};

export default function StructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />;
}

import type { Metadata } from 'next';
import AtiExperience from './AtiExperience';
import './ati.css';

const title = 'Agency Technology Index | WRKSTREAM';
const description =
  'A free self-service assessment for independent insurance agencies. Review customer growth, internal operations and carrier relationships, then identify a useful technology priority.';
const url = 'https://www.wrkstream.com/agency-technology-index';
const preview = process.env.VERCEL_ENV !== 'production';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
  ...(preview && { robots: { index: false, follow: false } }),
};

export default function AgencyTechnologyIndexPage() {
  return (
    <>
      <AtiExperience preview={preview} />
      <noscript>
        <p style={{ padding: '24px', background: '#fff', color: '#101114' }}>
          The interactive assessment needs JavaScript. You can also contact{' '}
          <a href="mailto:justin@wrkstream.com">justin@wrkstream.com</a> about
          your agency’s technology.
        </p>
      </noscript>
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import AtiExperience from './AtiExperience';
import { DIRECTORY_PATH, directoryEnabled } from './directory/data';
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
      {directoryEnabled() && (
        <nav aria-label="ATI navigation" style={{ background: '#f4f6fa', color: '#101114', padding: '12px 24px', fontSize: '14px', borderBottom: '1px solid #d8dfe7' }}>
          <Link href={DIRECTORY_PATH} style={{ color: '#265bdf', textDecoration: 'underline', textUnderlineOffset: '4px' }}>Browse the technology directory</Link>
        </nav>
      )}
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

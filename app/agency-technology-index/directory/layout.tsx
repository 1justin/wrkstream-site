import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '../../components/SiteHeader';
import { DIRECTORY_PATH, directoryEnabled, directoryIsPublic } from './data';
import s from './directory.module.css';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Agency Technology Index Directory | WRKSTREAM',
  description: 'Research agency software with published pricing, documented integrations and clear evidence limits.',
  ...(!directoryIsPublic() && { robots: { index: false, follow: false } }),
  alternates: { canonical: DIRECTORY_PATH },
};

export default function DirectoryLayout({ children }: { children: ReactNode }) {
  if (!directoryEnabled()) notFound();
  return <div className={s.page}>
    <a className={s.skip} href="#directory-content">Skip to directory content</a>
    <SiteHeader tone="light" hideCta cta="ati-directory-preview-nav" />
    {!directoryIsPublic() && <div className={s.preview}>Directory preview</div>}
    {children}
    <footer className={s.footer}>
      <div><Link href={DIRECTORY_PATH} className={s.footerTitle}>Agency Technology Index</Link><p>Research by WRKSTREAM for independent insurance agencies.</p></div>
      <div><p>WRKSTREAM owns HarborIQ. The same research criteria apply.</p><Link href={`${DIRECTORY_PATH}#research-method`}>How to read this research</Link><Link href="/agency-technology-index">Take the agency assessment</Link></div>
    </footer>
  </div>;
}

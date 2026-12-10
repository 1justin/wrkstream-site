import { BOOKING } from '../../config';
import { BookLink, Label, SolutionsNav, pageMeta } from '../../components/chrome';
import InquiryForm from '../../components/digital/InquiryForm';
import { readInitial } from '../../digital';
import s from '../../solutions.module.css';
import d from '../../digital.module.css';

const PATH = '/solutions/digital-experiences/start';

export const metadata = {
  ...pageMeta(PATH, 'Start a Project | WRKSTREAM Digital Experiences', 'Tell us about your business and what you’d like to build. We’ll confirm scope together and send a proposal and timeline.'),
  // A form, not content: keep it out of search results.
  robots: { index: false, follow: true },
};

export default async function StartPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const initial = readInitial(await searchParams);
  return (
    <main className={`${s.page} ${d.page}`}>
      <SolutionsNav href={BOOKING.digital} cta="dx-start-nav" ctaLabel="Book a call" back={['/solutions/digital-experiences', '← Digital Experiences']} />
      <header className={s.hero} style={{ paddingBottom: 40 }}>
        <Label>Digital Experiences / Start a project</Label>
        <h1 style={{ marginTop: 40, fontSize: 'clamp(44px, 6vw, 84px)' }}>Tell us about <em>your business.</em></h1>
        <p className={s.lead} style={{ maxWidth: 760, marginTop: 28 }}>A few structured questions so the first conversation is useful. It takes about three minutes, and nothing here commits you to anything.</p>
      </header>
      <section className={`${s.section} ${s.soft}`} style={{ paddingTop: 56 }}>
        <div className={d.startGrid}>
          <InquiryForm initial={initial} />
          <aside className={d.startAside}>
            <div className={d.box}>
              <h3>What happens next</h3>
              <ol>
                <li>We review what you’ve shared.</li>
                <li>We confirm requirements and scope with you.</li>
                <li>You receive a proposal and delivery timeline.</li>
                <li>Approve and submit a deposit to begin.</li>
              </ol>
            </div>
            <div className={d.box}>
              <h3>Rather just talk?</h3>
              <p>Book a 15-minute introduction instead. No preparation required.</p>
              <BookLink variant="ghost" href={BOOKING.digital} cta="dx-start-aside">Schedule an Introduction</BookLink>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

import { AGENCY_VIDEO } from '../../config';
import VideoSlot from '../../components/VideoSlot';
import Booked, { bookedMeta } from '../Booked';

export const metadata = bookedMeta('You’re booked | WRKSTREAM');

export default function AgencyBooked() {
  return (
    <Booked
      audience="agency"
      title={<>You’re booked. <em>Let’s get growing.</em></>}
      lead="Your calendar invite is on its way from TidyCal, with the video link. We’ll talk about where your agency wants to grow, and you’ll leave with a few specific opportunities worth chasing."
      steps={[
        { title: 'We prepare', body: 'We look at your website, local market and online presence before the call, so we can talk specifics from the first minute.' },
        { title: 'We talk', body: 'Your book, the lines and carriers you want more of, and what’s slowing growth today. No software demo.' },
        { title: 'You decide', body: 'If it’s a fit, we recommend a program and a kickoff date. If not, you still leave with ideas you can use.' },
      ]}
      prep={
        <>
          <p style={{ margin: '0 0 24px' }}>
            Nothing to install and nothing to fill out. If you have a minute, watch the one-minute overview so the
            call can go straight to your agency.
          </p>
          <VideoSlot
            src={AGENCY_VIDEO.src}
            poster={AGENCY_VIDEO.poster}
            captions={AGENCY_VIDEO.captions}
            length={AGENCY_VIDEO.length}
            title="How WRKSTREAM helps your agency grow"
            placeholder={false}
          />
        </>
      }
      next={{ href: '/solutions/insurance#how-it-works', label: 'See how the program works' }}
    />
  );
}

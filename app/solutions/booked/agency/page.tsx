import { AGENCY_VIDEO } from '../../config';
import VideoSlot from '../../components/VideoSlot';
import Booked, { bookedMeta } from '../Booked';

export const metadata = bookedMeta('You’re booked | WRKSTREAM');

export default function AgencyBooked() {
  return (
    <Booked
      audience="agency"
      title="You’re booked."
      titleEm="Let’s get growing."
      lead="We’re looking forward to meeting you. Your calendar invite is on its way from TidyCal. Between now and then, we’ll do the homework, so every minute of the call goes to your agency and where it can grow."
      steps={[
        {
          when: 'Before the call',
          title: 'We do the homework',
          body: 'You don’t lift a finger. We study your agency so we arrive with ideas, not questions.',
          checks: ['Your website and online presence', 'Your local market and competitors', 'Early growth opportunities to explore'],
        },
        {
          when: 'On the call · 25 min',
          title: 'We focus on your agency',
          body: 'A real conversation about your business and where it can go. No software demo.',
          checks: ['Your book, lines and carriers', 'What’s slowing growth today', 'Ideas you can act on right away'],
        },
        {
          when: 'After the call',
          title: 'We take it off your plate',
          body: 'If it’s a fit, we handle the heavy lifting so your team can keep doing what it does best.',
          checks: ['A recommended program and kickoff date', 'A clear plan, with the work on us', 'Nothing new for your team to learn'],
        },
      ]}
      prepTitle={<>Got a minute? <em>Watch this.</em></>}
      prep={
        <p>
          A quick look at how we help agencies like yours grow. As you watch, jot down any questions, and the lines
          or carriers you’d most like more of. We’ll start there.
        </p>
      }
      media={
        <VideoSlot
          src={AGENCY_VIDEO.src}
          poster={AGENCY_VIDEO.poster}
          captions={AGENCY_VIDEO.captions}
          length={AGENCY_VIDEO.length}
          title="How WRKSTREAM helps your agency grow"
          placeholder={false}
        />
      }
      next={{ href: '/solutions/insurance#how-it-works', label: 'See how the program works' }}
    />
  );
}

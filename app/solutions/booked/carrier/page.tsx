import Booked, { bookedMeta } from '../Booked';

export const metadata = bookedMeta('You’re booked | WRKSTREAM');

export default function CarrierBooked() {
  return (
    <Booked
      audience="carrier"
      title={<>You’re booked. <em>Talk soon.</em></>}
      lead="Your calendar invite is on its way from TidyCal, with the video link. In 25 minutes we’ll look at where your agencies can write more of the business you want, and whether a partnership fits."
      steps={[
        { title: 'We prepare', body: 'We review your public appetite, footprint and agency channel, so the time goes to your priorities, not a pitch.' },
        { title: 'We talk', body: 'Your growth goals, the agencies you want to grow and which model fits: referral, co-op or a sponsored cohort.' },
        { title: 'You decide', body: 'If it’s a fit, you get a short outline of next steps within two business days. If not, you’ll hear that plainly too.' },
      ]}
      prep={
        <>
          Nothing is required. If it’s handy, bring a short list of agencies you’d like to see grow, or the lines and
          regions you most want to write. Reply to your confirmation email to share anything ahead of time.
        </>
      }
      next={{ href: '/solutions/insurance/partners#forward', label: 'Get the forwardable intro for your agencies' }}
    />
  );
}

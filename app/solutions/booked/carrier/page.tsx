import Booked, { bookedMeta } from '../Booked';

export const metadata = bookedMeta('You’re booked | WRKSTREAM');

export default function CarrierBooked() {
  return (
    <Booked
      audience="carrier"
      title="You’re booked."
      titleEm="Talk soon."
      lead="Thanks for making the time. Your calendar invite is on its way from TidyCal. We’ll come prepared, so the 25 minutes goes to your priorities and how your agencies can write more of the business you want."
      steps={[
        {
          when: 'Before the call',
          title: 'We do the homework',
          body: 'We study your appetite and channel, so the time goes to your priorities, not a pitch.',
          checks: ['Your appetite and priority lines', 'Your footprint and agency channel', 'Agencies likely ready to grow'],
        },
        {
          when: 'On the call · 25 min',
          title: 'We shape the partnership',
          body: 'Your growth goals, the agencies you want to grow and the model that fits your team.',
          checks: ['Your growth targets', 'Which agencies to start with', 'Referral, co-op or a sponsored cohort'],
        },
        {
          when: 'After the call',
          title: 'We carry it forward',
          body: 'If it’s a fit, you get a short outline of next steps within two business days, and we do the legwork.',
          checks: ['A clear outline of next steps', 'A proposed first group of agencies', 'A light lift for your team'],
        },
      ]}
      prepTitle={<>Nothing required. <em>Bring a list if handy.</em></>}
      prep={
        <p>
          A few agencies you’d like to see grow, or the lines and regions you most want to write, helps us get specific
          fast. Want to share anything ahead of time? Just reply to your confirmation email.
        </p>
      }
      next={{ href: '/solutions/insurance/partners#forward', label: 'Get the forwardable intro for your agencies' }}
    />
  );
}

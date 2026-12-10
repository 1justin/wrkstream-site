import Booked, { bookedMeta } from '../Booked';

export const metadata = bookedMeta('You’re booked | WRKSTREAM');

export default function EnvironmentalBooked() {
  return (
    <Booked
      audience="environmental"
      title="You’re booked."
      titleEm="Let’s get your technology working for you."
      lead="Thank you for making the time. Your calendar invite is on its way from TidyCal. We’ll come prepared, so the conversation goes straight to your operations, your systems and what’s getting in the way."
      steps={[
        {
          when: 'Before the call',
          title: 'We do the homework',
          body: 'We learn about your business before we meet, so we can talk specifics from the start.',
          checks: ['Your services and footprint', 'The regulatory picture you work in', 'Where technology likely slows you down'],
        },
        {
          when: 'On the call',
          title: 'We focus on your priorities',
          body: 'What’s working, what isn’t and which decisions are coming up, from vendors to modernization to AI.',
          checks: ['Your current systems and vendors', 'Decisions on your plate', 'Where a technology office would help'],
        },
        {
          when: 'After the call',
          title: 'We take it from there',
          body: 'If it’s a fit, we outline a scope sized to your business, with the heavy lifting on us.',
          checks: ['A clear outline of next steps', 'A scope sized to your business', 'No replacement required to start'],
        },
      ]}
      prepTitle={<>Nothing required. <em>Bring your questions.</em></>}
      prep={
        <p>
          If it’s handy, jot down the systems you rely on most and the technology decisions you’re facing this year.
          Want to share anything ahead of time? Just reply to your confirmation email.
        </p>
      }
      next={{ href: '/solutions/environmental-waste#possible', label: 'See what we could solve together' }}
    />
  );
}

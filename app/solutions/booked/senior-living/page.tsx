import Booked, { bookedMeta } from '../Booked';

export const metadata = bookedMeta('You’re booked | WRKSTREAM');

export default function SeniorLivingBooked() {
  return (
    <Booked
      audience="senior-living"
      title="You’re booked."
      titleEm="Let’s make moving in easier."
      lead="Thank you for making the time. Your calendar invite is on its way from TidyCal. We’ll come prepared, so the conversation goes straight to your community, your residents and how move-ins work for you today."
      steps={[
        {
          when: 'Before the call',
          title: 'We do the homework',
          body: 'We learn about your community before we meet, so we can talk specifics from the start.',
          checks: ['Your community and care levels', 'Openings or expansions underway', 'Where move-ins likely get stuck'],
        },
        {
          when: 'On the call',
          title: 'We focus on your residents',
          body: 'How move-ins work today, what your team juggles and what a smoother experience could look like.',
          checks: ['Your current move-in process', 'Your CRM and intake handoff', 'How Project Move In would fit'],
        },
        {
          when: 'After the call',
          title: 'We take it from there',
          body: 'If it’s a fit, we outline a setup designed around your community, with the heavy lifting on us.',
          checks: ['A clear outline of next steps', 'A setup built around your team', 'No new software to administer'],
        },
      ]}
      prepTitle={<>Nothing required. <em>Bring your questions.</em></>}
      prep={
        <p>
          If it’s handy, think about how many residents you expect to welcome in the coming months, and the parts of
          move-in that take your team the most time. Want to share anything ahead of time? Just reply to your
          confirmation email.
        </p>
      }
      next={{ href: '/solutions/senior-living#how-it-works', label: 'See how Project Move In works' }}
    />
  );
}

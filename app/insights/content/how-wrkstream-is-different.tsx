import Link from 'next/link';
import { Cta, Review, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>WRKSTREAM is a small product studio in Chicago. We differ from a marketing agency, a consultancy and a software vendor in one practical way: we start with what the business needs to improve, and then we do the work ourselves, whether that turns out to be a website, a connection between two systems, a piece of software or a decision to leave something alone.</p>
      <p>People ask me which of those three we are. This is the answer I give, including the cases where one of them is the better choice.</p>

      <h2>What each kind of firm is good at</h2>
      <Table caption="Four kinds of help and when each fits">
        <thead><tr><th>Kind of firm</th><th>What you get</th><th>Fits best when</th></tr></thead>
        <tbody>
          <tr><th>Marketing agency</th><td>Campaigns, content, ads and often the website</td><td>You know your systems work and you need more people to find you</td></tr>
          <tr><th>Consultancy</th><td>Analysis and a recommendation, usually as a report or a deck</td><td>You have a team that can carry out the plan once it’s written</td></tr>
          <tr><th>Software vendor</th><td>A product, with setup and support for that product</td><td>You’ve already decided which product you need</td></tr>
          <tr><th>WRKSTREAM</th><td>A review of the business, a ranked plan and the people who then build and connect what’s in it</td><td>You aren’t sure which of the above you need, or you’ve tried one and the problem is still there</td></tr>
        </tbody>
      </Table>
      <p>All three of the others do good work. The trouble starts when the problem crosses their boundaries. A new website brings in inquiries that nobody follows up, because follow-up lives in a different system. A strategy report recommends a tool that nobody has time to set up. A vendor installs its product well and has no opinion about the four other products it has to work beside.</p>

      <h2>Where we start</h2>
      <p>We start by asking what has to get better: more new business, fewer hours lost to re-typing, a team that trusts its numbers. Then we look at how work moves through the business today, with the people who do it. Technology comes third. Sometimes the answer is a setting nobody turned on.</p>
      <p>For companies that want that review on its own, we run it as a <Link href="/solutions/business-assessment">three-week assessment</Link> for a fixed fee, agreed before we start. It ends in a ranked plan: what to connect, what to cancel and what to leave alone.</p>

      <h2>We do the work</h2>
      <p>After the plan, the same people build it. That can mean designing and hosting a website, connecting it to your CRM and calendar, setting up search and AI visibility, or building software when nothing on the market fits. Each engagement has one lead, an agreed scope and defined deliverables, and we bring in specialists we trust when a job needs them.</p>
      <p>My own background covers hardware engineering, product leadership and building and running software platforms. I mention it because it shapes how we work. We care how a thing is used on a normal Tuesday by the person who has to use it.</p>

      <h2>We build our own products</h2>
      <p>HarborIQ, a CRM for independent insurance agencies, is one of several products we’ve built and run over the years, and more are in development for other industries, waste and environmental services among them. Running our own products means we answer the support questions, pay for the hosting and live with our design decisions for years. It makes us more careful about what we recommend to clients, and more honest about what software can and can’t fix.</p>
      <p>It also creates a conflict of interest when a client needs something we sell, so we say that every time one of our products comes up. Our <Link href="/insights/best-crm-independent-insurance-agencies">CRM comparison</Link> names the agencies I’d send to a competitor.</p>

      <Review>Justin, this one should be in your words. I drafted it from the About page and the solutions pages so the slot isn’t empty: the three-way comparison, “start with the business”, one lead and agreed scope, your background and HarborIQ. Nothing here is a new claim, but the emphasis is my guess at what you’d say to a prospect who asks “why you?”. Per your note, the products section now presents HarborIQ as one of several products built and run, past and present, and alludes to a waste-industry product without naming it. Tell me if you want Gatty named, and which past products you’d list. A five-minute voice memo would let me rewrite the rest properly. If you’d rather not publish a piece about the company at all, tell me and I’ll swap in another topic.</Review>

      <Cta article="how-wrkstream-is-different" placement="article-M-08-mid" />

      <h2>When we’re the wrong choice</h2>
      <ul>
        <li><strong>You need a large team on site for a year.</strong> We’re small on purpose. A big systems integrator is built for that.</li>
        <li><strong>You only need ads run.</strong> A marketing agency that does nothing else will do it for less.</li>
        <li><strong>You’ve chosen your software and need it installed.</strong> Go to the vendor or one of its certified partners.</li>
        <li><strong>You want a report to take to the board and nothing built.</strong> A consultancy is set up for exactly that.</li>
      </ul>

      <h2>How working with us goes</h2>
      <p>You’ll get direct communication and honest feedback, and we expect the same back. We take engagements where people take responsibility and care more about progress than about protecting their position. If we think a project won’t pay for itself, we’ll say so before you’ve spent anything on it.</p>
      <p>Most clients start with a short call and then either the assessment or one defined project. From there the work either earns a second project or it doesn’t.</p>
    </>
  );
}

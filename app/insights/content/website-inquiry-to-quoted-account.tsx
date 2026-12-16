import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>To turn an insurance website inquiry into a quoted account, three things have to happen every time: the inquiry reaches a named person within minutes, that person responds the same business day, and every inquiry is tracked to an outcome. Agencies lose most web leads in the hours between the form and the first reply.</p>
      <p>Harvard Business Review put it bluntly in a well-known article on online sales leads: “most companies are not responding nearly fast enough.” An insurance shopper has usually asked more than one agency. The first one to reply with something useful starts the conversation.</p>

      <h2>The path an inquiry takes</h2>
      <Table caption="Five handoffs, and where each one fails">
        <thead><tr><th>Step</th><th>What should happen</th><th>How it fails</th></tr></thead>
        <tbody>
          <tr><th>1. The form</th><td>Asks for name, contact details and what they need</td><td>Too many fields, or it breaks on a phone</td></tr>
          <tr><th>2. Delivery</th><td>Lands in your pipeline and alerts a person</td><td>Goes to a shared inbox nobody watches, or to spam</td></tr>
          <tr><th>3. Assignment</th><td>One producer owns it within minutes</td><td>Everyone assumes someone else took it</td></tr>
          <tr><th>4. First response</th><td>A call or a personal reply the same business day</td><td>An automatic “we got your message” and then nothing</td></tr>
          <tr><th>5. Follow-up</th><td>A scheduled next step until there’s a quote or a no</td><td>One attempt, no answer, forgotten</td></tr>
        </tbody>
      </Table>

      <h2>Fix the routing</h2>
      <p>Decide the rule before the next lead arrives. Common ones:</p>
      <ul>
        <li><strong>By line of business.</strong> Commercial inquiries to commercial producers, personal lines to the personal lines team.</li>
        <li><strong>By turn.</strong> Each new inquiry goes to the next producer in order.</li>
        <li><strong>By territory or relationship.</strong> If the person names a producer or an existing client, it goes there.</li>
      </ul>
      <p>Whichever you choose, add a backstop: if nobody has opened the inquiry within a set time, it alerts a second person. Leads arrive at lunch and on vacation days too.</p>

      <h2>Set a response standard</h2>
      <p>Write down a target your team can meet, and measure it. For example: during business hours, a person responds within 15 minutes; after hours, by 9 the next morning. The acknowledgment email can be automatic. The response that counts is a person asking a real question about what they need.</p>
      <p>Make the first reply easy to act on. Offer a specific time to talk or a link to book one, and say what you’ll need from them to quote.</p>

      <h2>Plan the follow-up</h2>
      <p>People asking for insurance quotes are busy and often don’t answer the first call. Decide in advance how many attempts you’ll make and over how many days, and mix phone, email and text where the person has agreed to texts. Each attempt is a task with a date, owned by the producer, so it shows up on a list instead of depending on memory.</p>
      <Review>Justin, three flags. (1) The HBR line is quoted from the article’s summary, which is the only part I could read; the full piece is behind a paywall, so I left out its specific figures. (2) The 15-minute and 9 a.m. targets are an example I made up to show what a written standard looks like. Replace them with what you’d recommend. (3) Text messages to prospects have consent rules; I kept it to “where the person has agreed.”</Review>

      <Cta article="website-inquiry-to-quoted-account" placement="article-36-mid" />

      <h2>Track four numbers</h2>
      <Table caption="What to count each month">
        <thead><tr><th>Number</th><th>What it tells you</th></tr></thead>
        <tbody>
          <tr><th>Inquiries received</th><td>Whether the website is bringing people in</td></tr>
          <tr><th>Time to first personal response</th><td>Whether routing works</td></tr>
          <tr><th>Inquiries that reached a quote</th><td>Whether follow-up works</td></tr>
          <tr><th>Quotes that bound</th><td>Whether these are the right prospects</td></tr>
        </tbody>
      </Table>
      <p>If inquiries are low, the problem is upstream, and <Link href="/insights/insurance-agency-website-leads">why your website isn’t generating leads</Link> covers it. If inquiries are fine and quotes are low, the problem is in the five handoffs above.</p>

      <h2>Test it yourself</h2>
      <p>Tonight, fill out your own website form from your phone with a personal email address. Write down the time. Then watch what happens: what arrives in your inbox, who at the agency sees it and when someone contacts you. Do it again on a Saturday. What you learn in those two tests is usually enough to know what to fix first.</p>

      <Sources checked="December 16, 2026">
        <Source href="https://hbr.org/2011/03/the-short-life-of-online-sales-leads">Harvard Business Review, The Short Life of Online Sales Leads (2011)</Source>
      </Sources>
    </>
  );
}

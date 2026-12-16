import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>An agency website in 2027 needs five things the template sites of a few years ago didn’t have: real video of real people, pages that load fast on a phone, forms that feed your other systems, analytics that count leads, and content that an AI assistant can read and quote. The design can be simple. A static brochure with stock photos and a “Contact us” form no longer does the job.</p>

      <h2>Who’s reading your site now</h2>
      <p>Two kinds of visitor matter. One is the person comparing you with two other agencies on a phone. The other is software: Google’s crawler, Bing’s, and the AI assistants people now ask for recommendations.</p>
      <p>BrightLocal’s 2026 consumer survey of 1,002 U.S. adults found that the share of people using AI tools such as ChatGPT when they look up reviews of local businesses rose from 6% to 45% in a year, while Google’s share fell from 83% to 71%. Your site has to make sense to both audiences.</p>

      <Table caption="What changed between a template site and a 2027 site">
        <thead><tr><th></th><th>Template site</th><th>2027 site</th></tr></thead>
        <tbody>
          <tr><th>People</th><td>Stock photos</td><td>Your team on video, by name</td></tr>
          <tr><th>Pages</th><td>One “Services” page listing every line</td><td>A page for each thing you want to be found for, answering the questions customers ask</td></tr>
          <tr><th>Forms</th><td>An email to a shared inbox</td><td>A lead in your CRM or AMS with an owner and a due time</td></tr>
          <tr><th>Measurement</th><td>Page views</td><td>Quote requests, calls and booked appointments, by source</td></tr>
          <tr><th>Updates</th><td>When the template is replaced</td><td>Monthly, with a date on each page</td></tr>
        </tbody>
      </Table>

      <h2>1. Put real people on video</h2>
      <p>People choose an independent agent because they want a person. Show them one. A one-minute video of a producer answering a common question does more for trust than a paragraph about “personalized service.”</p>
      <p>It doesn’t need a crew. A phone video is better than no video. Put the video on the page that covers the same topic, and add it to your Google Business Profile too. Google allows videos there of up to 30 seconds and 75 MB at 720p or higher, which is enough for an introduction.</p>
      <p>One technical note. Google only shows a video in its video results when the page exists mainly to show that one video. A clip inside an article helps the reader and won’t appear there, so host your best ones on their own pages or on YouTube as well. <Link href="/insights/business-video-types">Our guide to the kinds of business video</Link> will help you pick a first one.</p>

      <h2>2. Make it fast on a phone</h2>
      <p>Google publishes three measures of page experience, called Core Web Vitals, and the targets for each. The main content should appear within 2.5 seconds. The page should respond to a tap in under 200 milliseconds. The layout shouldn’t jump as it loads. Google’s free PageSpeed Insights tool tests any address against them. Run your homepage and your quote page, on mobile.</p>
      <p>Oversized photos, chat widgets and tracking scripts are the usual causes of a slow page. Remove what you aren’t using before you pay for a redesign.</p>

      <h2>3. Connect the forms to your systems</h2>
      <p>A quote request should become a record in your CRM or AMS, assigned to a named person, with a notification and a deadline. Connecting a website to other systems is easier and more reliable than it was a few years ago, through built-in integrations, tools like Zapier or a small custom connection.</p>
      <p>Test it the way a customer would. Submit your own form on a Friday afternoon and see where it lands and who responds. <Link href="/insights/insurance-agency-website-leads">We walk through that test here</Link>.</p>

      <h2>4. Count leads</h2>
      <p>Google Analytics is free. In the current version you mark the actions that matter to you as “key events.” For an agency those are a submitted quote form, a click on the phone number and a booked appointment. Set up those three and review them monthly by source, so you know whether leads came from search, your Google profile, a referral partner or an ad.</p>
      <p>If the report in front of you only shows visitors and page views, it can’t tell you whether the site is working.</p>

      <h2>5. Write for AI assistants too</h2>
      <p>AI assistants answer questions by reading pages. They can only recommend you for commercial auto in your county if a page on your site says, in plain words, that you write commercial auto in your county, who it’s for and how to start. One page per topic, a direct answer in the first paragraph and a visible date all help. <Link href="/insights/seo-ai-search-insurance-agencies">Our guide to SEO and AI search for agencies</Link> covers this in detail.</p>
      <p>Reviews feed the same systems. In the BrightLocal survey, 47% of consumers said they wouldn’t use a business with fewer than 20 reviews. Ask for a review after every good interaction.</p>

      <h2>What about design?</h2>
      <p>Design trends change every year, and most of them don’t matter to someone looking for a quote. What matters is that the site looks current, reads easily on a phone and sounds like you. If yours is recognizably the same template as three other agencies in town, that’s the part to fix.</p>
      <Review>Justin, you asked for research on 2027 design trends. I couldn’t find a sourced trend list worth citing, so this section gives your view from the recording (template sites aren’t acceptable any more) without naming trends. If you want named trends, tell me which ones you see and I’ll write them as your opinion.</Review>

      <Cta article="insurance-agency-website-2027" placement="article-M03-mid" />

      <h2>A 30-minute check of your own site</h2>
      <ol>
        <li>Open it on your phone. Count the seconds until you can read the headline.</li>
        <li>Find a real person’s face and name. Note how many taps it took.</li>
        <li>Submit the quote form with your own details. Time the response.</li>
        <li>Ask an AI assistant who writes your main line of business in your town, and see whether you’re mentioned.</li>
        <li>Look for a date anywhere on the site that’s from this year.</li>
      </ol>

      <Sources checked="December 16, 2026">
        <Source href="https://www.brightlocal.com/research/local-consumer-review-survey/">BrightLocal, Local Consumer Review Survey 2026</Source>
        <Source href="https://developers.google.com/search/docs/appearance/core-web-vitals">Google Search Central, Core Web Vitals</Source>
        <Source href="https://developers.google.com/search/docs/appearance/video">Google Search Central, video best practices</Source>
        <Source href="https://support.google.com/business/answer/6103862?hl=en">Google Business Profile Help, photo and video guidelines</Source>
        <Source href="https://marketingplatform.google.com/about/analytics/">Google Analytics</Source>
        <Source href="https://support.google.com/analytics/answer/9267568?hl=en">Google Analytics Help, key events</Source>
      </Sources>
    </>
  );
}

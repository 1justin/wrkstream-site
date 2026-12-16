import Link from 'next/link';
import { Cta, Review, Source, Sources } from '../components';

export default function Body() {
  return (
    <>
      <p>Last year we rebuilt the website for Sertler &amp; Associates, an independent agency in the Chicago area whose team speaks five languages. Once Search Console was connected, one of the first searches it showed us was a person looking for trucking company insurance in Chicago, typed in Russian. Google had matched that search to Sertler’s location, a commercial niche the agency writes and a language its staff speaks. Google Analytics also recorded visitors arriving from ChatGPT.</p>
      <p>The site says plainly what the agency sells, where and to whom, and both Google and ChatGPT could read it. Here’s how to do the same for your agency.</p>

      <h2>Write one page for each thing you want to be found for</h2>
      <p>A lot of agency sites I look at have a single “Products” page listing auto, home, business and life. That page can’t rank for “contractor general liability insurance in Naperville,” because it never says those words.</p>
      <p>Give each line of business you want more of its own page. On it, say who it’s for, which towns you serve, which carriers you place it with, what it usually covers and the three questions customers ask you most. Write those questions the way customers ask them on the phone. “Do I need commercial auto if I use my own truck for work?” is a search people type and a question people put to ChatGPT.</p>
      <p>To find the words, start with Google Search Console, which is free and shows the searches your site already appears for. A keyword tool such as Neil Patel’s Ubersuggest will give you rough monthly volumes for the phrases you’re considering. Don’t chase the biggest number. “Car insurance” belongs to national carriers with advertising budgets. “SR-22 insurance Joliet” can belong to you.</p>

      <h2>Structure the site so machines can read it</h2>
      <p>This part gets technical, so here’s a short list to hand whoever maintains your site.</p>
      <ul>
        <li>Every page has one clear title and one main heading that say what the page is about.</li>
        <li>The text is real text in the page. Words inside an image or a PDF flyer are much harder for a crawler to use.</li>
        <li>Pages link to each other with descriptive words. “Commercial auto for landscapers” tells a crawler more than “click here.”</li>
        <li>The site loads properly on a phone.</li>
        <li>There’s a sitemap, and it’s submitted to both Google and Bing.</li>
      </ul>

      <h2>What Google says about AI answers</h2>
      <p>Google’s guidance on AI Overviews and AI Mode is shorter than the advice being sold around it. To appear in those answers, a page has to be indexed and eligible to show in regular Google Search. Google says you don’t need special AI files or markup, and that Search ignores llms.txt. The basics still apply: crawlable pages with useful content you didn’t copy from everyone else.</p>
      <p>So if a consultant offers you an “AI optimization package” built on a special file, ask what it does that a well-written service page doesn’t.</p>

      <h2>Let ChatGPT’s crawler in, and submit to Bing</h2>
      <p>OpenAI uses a crawler called OAI-SearchBot to find pages for ChatGPT search. Its documentation says a site appears only if that crawler is allowed in the site’s robots.txt file. Some website builders and security plugins block AI crawlers by default, so ask your web person to check. OpenAI runs a separate crawler, GPTBot, for training its models. You can allow the first and block the second if that’s your preference.</p>
      <p>Bing matters more than its market share suggests, because OpenAI names Bing as one of the search providers ChatGPT draws on. Set up Bing Webmaster Tools, submit your sitemap and turn on IndexNow, a free protocol that tells Bing when you add or change a page. Google isn’t part of IndexNow, so keep using Search Console there.</p>

      <h2>Keep your Google Business Profile current</h2>
      <p>For “insurance agent near me,” the map results come from your Business Profile more than your website. Google says local results are based mainly on relevance, distance and prominence, and that you can’t pay for a better position. What you control is whether the profile is complete and accurate: hours, services, photos, and replies to reviews.</p>

      <h2>Update the site more than once a year</h2>
      <p>A site that hasn’t changed since it launched gives a crawler no reason to come back. Add something useful each month. Answer a question a client asked that week, write up a change in your state’s requirements, or explain a coverage in plain words. At Sertler, the search data pointed to trucking, so trucking questions are what the agency is writing about next, in each of its five languages.</p>

      <h2>More of your customers will ask an assistant first</h2>
      <p>In BrightLocal’s 2026 consumer survey of about 1,000 U.S. adults, 45% said they had used ChatGPT or another AI tool for local business recommendations, up from 6% a year earlier. J.D. Power reported in August 2026 that 29% of auto and home insurance customers use AI tools for research, service or shopping.</p>
      <p>I think the next step is assistants doing the searching for people: comparing agencies and coming back with a shortlist. If that happens, the early part of your marketing is read by software before a person sees it, and it will reward the same things as above. State plainly what you sell, where and for whom. Nobody can promise you a ranking or a mention in an AI answer, and you should be skeptical of anyone who does.</p>

      <Cta kind="agency" placement="article-34-mid" title="Want this done for you?" body="Search and AI-search setup is part of our agency growth program: the pages, the structure, the listings and the analytics to see what’s working." />

      <h2>A one-hour check you can do today</h2>
      <ol>
        <li>Search Google for your top three lines of business plus your town. Note where you appear.</li>
        <li>Ask ChatGPT the same three questions the way a customer would. Note whether it names you and which sites it cites.</li>
        <li>Open yoursite.com/robots.txt and look for any line that blocks OAI-SearchBot or Bingbot.</li>
        <li>Open your Google Business Profile and fix anything out of date.</li>
        <li>Write down the date and repeat the same searches next month.</li>
      </ol>
      <p>Then follow a quote request through your own site, which we walk through in <Link href="/insights/insurance-agency-website-leads">Why isn’t your insurance agency website generating leads?</Link></p>
      <Review>Justin, the Sertler details come from the case study already on the site. Please confirm the agency is comfortable being named in an article as well, and that “last year” is right for the rebuild.</Review>

      <Sources checked="December 16, 2026">
        <Source href="https://developers.google.com/search/docs/appearance/ai-features">Google Search Central, AI features and your website</Source>
        <Source href="https://developers.openai.com/api/docs/bots">OpenAI, overview of OpenAI crawlers</Source>
        <Source href="https://help.openai.com/en/articles/10093903-chatgpt-search-for-enterprise-and-edu">OpenAI Help, ChatGPT search and Bing</Source>
        <Source href="https://www.indexnow.org/">IndexNow</Source>
        <Source href="https://support.google.com/business/answer/7091">Google Business Profile Help, how local ranking works</Source>
        <Source href="https://www.brightlocal.com/research/local-consumer-review-survey/">BrightLocal, Local Consumer Review Survey 2026</Source>
        <Source href="https://www.insurancejournal.com/news/national/2026/08/28/883247.htm">Insurance Journal, J.D. Power AI Insurance Experience Study</Source>
      </Sources>
    </>
  );
}

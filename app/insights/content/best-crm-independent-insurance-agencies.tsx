import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>We make one of the products on this list, so read it knowing that. HarborIQ is first because we built it with independent agencies. For each of the others I’ve said what it does well, what it connects to, who owns the company and the kind of agency I’d send to it instead of to us.</p>
      <p>Most CRM lists rank by monthly price. Price matters least of the four things I’d weigh, because the subscription is the smallest cost of a CRM your team stops opening in March.</p>

      <h2>What value means for an agency</h2>
      <ul>
        <li><strong>What it does.</strong> Some of these run a sales pipeline. Some run marketing. One answers carrier appetite questions. Decide which job you’re hiring for before you compare anything.</li>
        <li><strong>What it plugs into.</strong> Your AMS, your email, your phone system and your website forms. A CRM that can’t see policy and renewal data leaves your staff typing it twice.</li>
        <li><strong>Who owns it, and how big they are.</strong> A public parent with its own AMS, a private equity owner, a founder-owned company and a small studio will each treat you differently in three years. I come back to this below.</li>
        <li><strong>What it costs.</strong> Compare this last, and count setup time and per-seat fees along with the subscription.</li>
      </ul>
      <p>Most of the agencies we talk to end up choosing among the first three on this list: HarborIQ, AgencyZoom and GoHighLevel. The other four fit narrower cases.</p>
      <Review>Justin, “most of the agencies we talk to” is your observation from this morning in my words. Keep it only if you’d say it to a prospect.</Review>

      <Table caption="Seven options at a glance">
        <thead><tr><th>CRM</th><th>What it does best</th><th>What it plugs into</th><th>Who owns it</th><th>Best fit</th></tr></thead>
        <tbody>
          <tr><th>HarborIQ</th><td>Shared pipeline, renewals, and carrier appetite answers with the source cited</td><td>CSV import from five AMS products. Gmail.</td><td>WRKSTREAM, a small private studio. That’s us.</td><td>Solo to mid-sized agencies that want a pipeline beside their AMS</td></tr>
          <tr><th>AgencyZoom</th><td>Sales automation, onboarding and renewal sequences, producer goals</td><td>AMS360, QQCatalyst, HawkSoft, NowCerts</td><td>Vertafore, part of publicly traded Roper Technologies</td><td>Multi-producer teams on a Vertafore AMS or HawkSoft</td></tr>
          <tr><th>GoHighLevel</th><td>Marketing: websites, funnels, text and email automation, review requests, AI phone and chat</td><td>Over 500 business tools and an open API. No AMS is named.</td><td>Private. Its founders are the largest shareholders.</td><td>Agencies that want one marketing system and have someone to set it up</td></tr>
          <tr><th>Better Agency (GloveBox CRM)</th><td>Prebuilt email and text campaigns</td><td>Not named on its pricing page</td><td>GloveBox, a venture-backed private company</td><td>Agencies that want campaigns already written</td></tr>
          <tr><th>The CRM in your AMS</th><td>One login for sales and service</td><td>It is the AMS</td><td>Applied Systems is private equity owned. HawkSoft belongs to its founders.</td><td>Teams that will only ever open one system</td></tr>
          <tr><th>HubSpot</th><td>Email marketing, forms, website tracking</td><td>General business software. Nothing insurance-specific.</td><td>Publicly traded</td><td>Agencies with a marketing person on staff</td></tr>
          <tr><th>Salesforce Financial Services Cloud</th><td>Brokerage features at the higher tiers</td><td>Whatever your administrator builds</td><td>Publicly traded</td><td>Large brokerages with an administrator</td></tr>
        </tbody>
      </Table>

      <h2>1. HarborIQ</h2>
      <p><strong>What it does.</strong> HarborIQ covers clients and prospects, a pipeline with Prospect, Quoting and Bound stages, renewals built from policy expiration dates, follow-ups, tasks, notes, carrier contacts and portal links. The paid plan, called Intelligence, answers carrier appetite questions. Your staff type a risk in plain language and get an answer drawn from the underwriting guides and appetite bulletins your agency has loaded, with the source document, page and date cited.</p>
      <p><strong>What it plugs into.</strong> Less than the others, and I’d rather you hear that from me. HarborIQ doesn’t sync with your AMS automatically. You import a CSV export from Applied Epic, EZLynx, HawkSoft, NowCerts or AMS360. Gmail is connected, and Outlook is listed as coming soon.</p>
      <p><strong>Who owns it.</strong> We do. WRKSTREAM is a small, private product studio in Chicago, and the people who build HarborIQ are the people who answer your questions about it. The trade-off is size. We don’t have a large support department or a marketplace of add-ons, and you should weigh that.</p>
      <p><strong>Price.</strong> The CRM is free for the whole agency, with no per-person fee and no card required. Intelligence is $49 a month per agency for up to 30 people, with 300 shared carrier checks a month and reporting.</p>
      <p><strong>Choose something else if</strong> you need live two-way AMS data, your team runs on Outlook and can’t wait for that connection, or you want marketing automation more than a pipeline.</p>
      <Review>Justin, “the people who build HarborIQ are the people who answer your questions” is a promise about how you run support. Confirm it’s true today and that you want it in print.</Review>

      <h2>2. AgencyZoom</h2>
      <p><strong>What it does.</strong> AgencyZoom is a sales and automation tool built for agencies: lead and pipeline management, onboarding and renewal automation, goal dashboards for producers and Google review requests. Two-way email and text start at the Growth plan.</p>
      <p><strong>What it plugs into.</strong> Vertafore names integrations with AMS360, QQCatalyst, HawkSoft and NowCerts. If you run EZLynx, AgencyZoom’s own support article says the two systems don’t talk to each other directly, and data moves by report upload or Zapier.</p>
      <p><strong>Who owns it.</strong> Vertafore bought AgencyZoom in 2021. Vertafore itself has belonged to Roper Technologies, a publicly traded company, since 2020. That gives AgencyZoom a stable parent with money behind it. Vertafore also sells AMS360 and QQCatalyst, and EZLynx belongs to its main competitor, Applied Systems. So if your AMS comes from Applied, ask where your integration sits on the roadmap before you sign.</p>
      <p><strong>Price.</strong> $149, $199 or $349 a month, each including up to seven users.</p>
      <p><strong>Choose it if</strong> you have several producers, you run a Vertafore AMS or HawkSoft, and you want sales automation more than a simple pipeline.</p>

      <h2>3. GoHighLevel</h2>
      <p><strong>What it does.</strong> GoHighLevel, which now calls itself HighLevel, is a marketing platform first. It builds websites, funnels and landing pages, sends text and email campaigns, books appointments, asks for reviews and runs automated follow-up. It also sells AI voice and chat agents as add-ons. HighLevel publishes a property and casualty snapshot, which is a prebuilt setup with a website template, forms, calendars and workflows for a P&amp;C agency.</p>
      <p><strong>What it plugs into.</strong> HighLevel says it connects to more than 500 business tools and offers an API and webhooks for custom connections. Its integrations page names no agency management system. Expect to build the link to HawkSoft, EZLynx or Epic yourself, or to live without one.</p>
      <p><strong>Who owns it.</strong> HighLevel is a private company in Dallas, founded in 2018. Its three founders are described as the largest shareholders, and General Atlantic took a minority stake in 2024. Its homepage counts more than 100,000 customers. Insurance is one of many industries it serves, and it was built for marketing agencies that resell it to their clients. Some of the “insurance CRMs” you’ll be pitched are HighLevel with a different logo. Agent CRM says so on its own site. That’s a fair way to buy it, as long as you know who supports you when a workflow breaks.</p>
      <p><strong>Price.</strong> $97, $297 or $497 a month, with unlimited users and contacts. The AI agents and some other features cost extra.</p>
      <p><strong>Where it falls short.</strong> It’s a toolkit. Someone has to build your pipelines, your renewal reminders and your campaigns, or you pay a reseller to do it. Out of the box it has no connection to your policy data.</p>
      <p><strong>Choose it if</strong> lead generation and follow-up are your main gap, and you have a person or a partner who will own the setup.</p>

      <h2>4. Better Agency (GloveBox CRM)</h2>
      <p>GloveBox announced it was acquiring Better Agency in December 2024, and the product now goes by GloveBox CRM. It’s built for independent P&amp;C agencies, with pipeline, renewal and service workflows, a shared inbox and a library of prebuilt email and text campaigns. GloveBox is a venture-backed company in Denver, so the product has money behind it and a parent that also sells a client app. The pricing page doesn’t name which AMS products it integrates with. Ask before you sign. Solo is $149 a month. Team is $179 for two people and $49 for each additional seat.</p>
      <p><strong>Choose it if</strong> you want campaigns that are already written, and you’d sooner pay for that than build your own.</p>

      <h2>5. The CRM inside your AMS</h2>
      <p>EZLynx includes a sales funnel with email campaigns and texting. Applied Epic lists marketing campaigns among its capabilities. The value is one login and no integration to maintain. If your producers will open one system and no more, use this one.</p>
      <p>Look at who owns your AMS too. Applied Systems, which sells both Epic and EZLynx, is owned by the private equity firm Hellman &amp; Friedman. In September 2026, Insurance Journal carried a Reuters report that the firm was exploring a sale. HawkSoft says it’s still owned by the group that founded it in 1995. Neither structure is good or bad for you by itself. A company being prepared for sale and a company run by its founders will make different choices about price increases and product investment, and you’ll be living with those choices.</p>
      <p>We cover the wider decision in <Link href="/insights/crm-vs-ams-insurance-agency">Does your agency need a CRM if it already has an AMS?</Link></p>

      <h2>6. HubSpot</h2>
      <p>HubSpot is a large public company with a general-purpose CRM. Email marketing, forms and website tracking are its strengths. It knows nothing about policies, expiration dates or carriers, so you’ll build those fields yourself and keep them current. The free CRM allows two users and 1,000 contacts, and Starter lists at $20 a month per seat.</p>
      <p><strong>Choose it if</strong> marketing is your main gap and someone on staff enjoys configuring software.</p>

      <h2>7. Salesforce Financial Services Cloud</h2>
      <p>Salesforce is the largest company on this list, and Financial Services Cloud is built to be customized by an administrator. The insurance brokerage features, including producer splits, commission tracking and renewal management, come with the $500 and $700 per user editions. The entry edition is $325. For a 50-person brokerage with an administrator, that can make sense. A five-person agency would spend more on the license than on a producer’s car.</p>

      <h2>Two more worth a look</h2>
      <p>Levitate focuses on client communication and names integrations with Applied Epic, EZLynx, HawkSoft, AMS360 and QQCatalyst. InsuredMine is an insurance CRM that HawkSoft lists among its partners. Neither published a per-user price that I could confirm, so get a written quote.</p>

      <h2>How to read the company behind the software</h2>
      <p>You’re choosing a company for the next five years along with a product. Four questions tell you most of what you need.</p>
      <ul>
        <li><strong>Does the owner sell something that competes with what you already run?</strong> A CRM owned by an AMS vendor will connect best to that vendor’s AMS.</li>
        <li><strong>Is the company public, private equity owned, venture-backed or founder-owned?</strong> Ask the salesperson directly, and ask when ownership last changed.</li>
        <li><strong>Is insurance their business or one of their markets?</strong> A general platform gives you more tools and less knowledge of how an agency works.</li>
        <li><strong>Who are they hiring?</strong> Read the careers page. A company adding product managers and engineers is investing in the software. A company adding mostly salespeople is investing in selling you the software it already has.</li>
      </ul>
      <Review>Justin, you said Applied lists a ton of sales roles and very few product roles. I counted its official job board today and the numbers don’t show that: 41 open roles, with 10 in sales, 6 in product and design, 10 in technology and 8 in customer experience. Vertafore had 31, with 4 in sales and 14 in engineering. So I kept the hiring test as a question the reader can ask and left Applied out of it. If you have a different count from another date, send it and I’ll add it with the date.</Review>

      <Cta kind="harboriq" placement="article-02-mid" title="Start with the free one" body="Import your prospects and expiration dates into HarborIQ and run your pipeline there for a month. If you outgrow it, you can export everything." />

      <h2>How to choose in a week</h2>
      <ol>
        <li>Write down the three things your producers most need to see each morning.</li>
        <li>Pick two CRMs from the table that do the job you need and connect to the systems you already run.</li>
        <li>Load the same 25 real prospects and 25 upcoming renewals into each.</li>
        <li>Have two producers work from each one for three days.</li>
        <li>Keep the one they opened without being reminded.</li>
      </ol>
      <p>If you’d like a second opinion, or you want someone else to run the trial, that’s work we do.</p>

      <Sources checked="December 16, 2026">
        <Source href="https://harboriq.co/pricing">HarborIQ, pricing</Source>
        <Source href="https://harboriq.co/works-with">HarborIQ, what it works with</Source>
        <Source href="https://www.agencyzoom.com/pricing/">AgencyZoom, pricing</Source>
        <Source href="https://www.vertafore.com/products/agencyzoom">Vertafore, AgencyZoom product page</Source>
        <Source href="https://support.agencyzoom.com/en/articles/4963992-ezlynx-integration">AgencyZoom support, EZLynx integration</Source>
        <Source href="https://betteragency.io/pricing">Better Agency, pricing</Source>
        <Source href="https://gbu.gloveboxapp.com/knowledge/glovebox-and-better-agency-have-joined-forces">GloveBox, acquisition of Better Agency</Source>
        <Source href="https://www.insurancejournal.com/news/national/2022/07/07/673026.htm">Insurance Journal, GloveBox Series A</Source>
        <Source href="https://www.gohighlevel.com/pricing">HighLevel, pricing</Source>
        <Source href="https://www.gohighlevel.com/integrations">HighLevel, integrations</Source>
        <Source href="https://www.gohighlevel.com/p-and-c-insurance-playbook">HighLevel, P&amp;C insurance playbook</Source>
        <Source href="https://dallasinnovates.com/dallas-sales-marketing-software-company-highlevel-gets-minority-growth-investment-from-general-atlantic/">Dallas Innovates, General Atlantic investment in HighLevel</Source>
        <Source href="https://blog.agent-crm.com/agent-crm-vs-highlevel/">Agent CRM, how it relates to HighLevel</Source>
        <Source href="https://www.sec.gov/Archives/edgar/data/882835/000088283523000016/rop-20221231.htm">Roper Technologies, annual report (Vertafore acquisition)</Source>
        <Source href="https://www.insurancejournal.com/news/midwest/2021/11/18/642908.htm">Insurance Journal, Vertafore acquires AgencyZoom</Source>
        <Source href="https://insurancejournal.com/news/national/2026/09/24/886717.htm">Insurance Journal, Applied Systems ownership</Source>
        <Source href="https://www.hawksoft.com/story/">HawkSoft, company story</Source>
        <Source href="https://www.hubspot.com/pricing/crm">HubSpot, CRM pricing</Source>
        <Source href="https://www.salesforce.com/financial-services/pricing/">Salesforce, Financial Services Cloud pricing</Source>
        <Source href="https://levitate.ai/insurance">Levitate for insurance</Source>
        <Source href="https://hawksoft.com/partners/">HawkSoft, partner integrations</Source>
      </Sources>
    </>
  );
}

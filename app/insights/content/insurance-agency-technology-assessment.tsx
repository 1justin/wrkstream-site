import Link from 'next/link';
import { Cta, Figure, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>A technology assessment is an interview and an inventory. Someone asks what software your agency uses, who uses it and what it costs, then follows a lead and a renewal through your office to see where people retype things or drop them. You get back a short list of what to fix first.</p>
      <p>You can do a basic version yourself in an afternoon, and I’ll show you how below. A paid one is worth it when you’re about to sign a multi-year contract, or when you’ve tried to fix the same problem twice.</p>

      <h2>What an assessment looks at</h2>
      <p>The ones I’ve seen in insurance mostly stop at the agency management system and the CRM. Those matter, and I’d still start there. But the agencies that call us are usually asking for more business, and the AMS is only part of that. So we look at six areas:</p>
      <ul>
        <li><strong>Core systems.</strong> Your AMS, rater, CRM and document storage, and whether they pass information to each other or your staff does it by hand.</li>
        <li><strong>Lead handling.</strong> What happens between a quote request on your website and a producer picking up the phone.</li>
        <li><strong>Marketing.</strong> Your website, your Google Business Profile, your reviews and whether anyone can see which of them produces calls.</li>
        <li><strong>Renewals and cross-sell.</strong> Who owns each renewal, how early they start and whether anyone looks for the second policy.</li>
        <li><strong>AI use.</strong> What your team already does in ChatGPT or Copilot, with or without a policy. In the Big “I” 2026 Agency Universe Study, 46% of agencies said they use AI, up from 15% two years earlier, and only 21% had a written AI policy.</li>
        <li><strong>Your goals.</strong> Where you want the agency to be in one year and in five. A setup that suits an owner planning to sell in three years is wrong for one planning to double the commercial book.</li>
      </ul>

      <h2>Run a basic one yourself this week</h2>
      <p>Block two hours and bring your office manager.</p>
      <ol>
        <li><strong>List every subscription.</strong> Pull twelve months of card and bank statements and write down each software charge, what it’s for, who uses it and when they last logged in. Look for the tool nobody has opened since the person who bought it left.</li>
        <li><strong>Follow one new lead.</strong> Submit a quote request on your own website from a personal email. Time how long it takes to reach a producer, and count how many times someone types the prospect’s name and address into a different screen.</li>
        <li><strong>Follow one renewal.</strong> Pick a commercial account that renewed last quarter. Ask who started on it, how many days before expiration, and where the notes are.</li>
        <li><strong>Ask your team one question.</strong> “What do you do every day that feels like it should already be automatic?” Write down the answers without defending the software.</li>
      </ol>
      <p>If the same step shows up in two of those four, that’s your first project. In the same Big “I” study, 43% of agencies ranked working across multiple carrier interfaces among their top three technology problems, so expect carrier portals to come up.</p>

      <Table caption="A worksheet for step one">
        <thead><tr><th>Tool</th><th>Monthly cost</th><th>Who uses it</th><th>Last used</th><th>Connects to</th><th>Keep, connect or replace</th></tr></thead>
        <tbody>
          <tr><th>Agency management system</th><td></td><td></td><td></td><td></td><td></td></tr>
          <tr><th>Comparative rater</th><td></td><td></td><td></td><td></td><td></td></tr>
          <tr><th>CRM or pipeline tool</th><td></td><td></td><td></td><td></td><td></td></tr>
          <tr><th>Website and forms</th><td></td><td></td><td></td><td></td><td></td></tr>
          <tr><th>Email, texting and phone</th><td></td><td></td><td></td><td></td><td></td></tr>
          <tr><th>E-signature and documents</th><td></td><td></td><td></td><td></td><td></td></tr>
        </tbody>
      </Table>

      <h2>Watch for bolted-on AI</h2>
      <Figure
        src="/insights/bolted-on-ai-tube-tv.webp"
        alt="A 1970s wood-cabinet tube television hanging from a flat-panel TV wall mount"
        width={800}
        height={821}
        caption="Bolted-on AI."
      />
      <p>This picture is my favorite way to explain bolted-on AI. A lot of legacy software companies took the system you’ve had for fifteen years, added a chat box, and started calling it AI-powered. The mount is new. The TV is the same TV.</p>
      <p>AI that’s built in looks different. It does a job your staff used to do by hand, such as reading a carrier’s underwriting guide and telling you whether a risk fits, and it shows you where the answer came from.</p>
      <p>During an assessment, ask each vendor to show you the AI feature doing one of your real tasks with one of your real documents. If the demo is a chat box in the corner that summarizes a screen you were already looking at, treat it as a nice extra and leave it out of the buying decision.</p>

      <h2>What you should get back</h2>
      <p>Whoever runs it, ask for these four things in writing:</p>
      <ul>
        <li>An inventory of what you pay for, with the annual total.</li>
        <li>The two or three places your team loses the most time, with the evidence.</li>
        <li>A recommendation for each system: keep it, connect it to something or replace it.</li>
        <li>An order of work for the next twelve months, with an owner for each item.</li>
      </ul>
      <p>Catalyit, the technology guidance service several Big “I” state associations founded, publishes guides and assessments that are a good free starting point if your association includes it as a member benefit.</p>
      <Review>Justin, in your recording you said Catalyit only looks at CRMs and the AMS. I couldn’t confirm that from their site, so this paragraph recommends them without characterizing their scope. Add your own comparison here if you’re comfortable standing behind it.</Review>

      <Cta kind="assessment" placement="article-08-mid" title="Want us to run the full assessment?" body="Ours covers six areas, including marketing and AI, and takes about three weeks. The fee is fixed between $3,500 and $7,500 and agreed before we start. You get a private report and a prioritized roadmap." />

      <h2>When you don’t need one</h2>
      <p>If your team is under five people, your tools are a few years old and the afternoon exercise turns up one obvious problem, fix that problem and skip the formal review. Come back to it when you’re adding a location, changing your AMS or hiring your first operations person. If the decision in front of you is the AMS itself, start with <Link href="/insights/hawksoft-vs-ezlynx-vs-applied-epic">our demo scorecard for HawkSoft, EZLynx and Applied Epic</Link>.</p>

      <Sources checked="December 16, 2026">
        <Source href="https://www.independentagent.com/news/big-i-and-future-one-release-2026-agency-universe-study/">Big “I” and Future One, 2026 Agency Universe Study (AI use)</Source>
        <Source href="https://www.independentagent.com/2026-tech-marketing-signals-an-act-report-from-the-big-i-agency-universe-study/">ACT, 2026 Tech &amp; Marketing Signals (carrier interfaces, written AI policy)</Source>
        <Source href="https://www.catalyit.com/">Catalyit</Source>
      </Sources>
    </>
  );
}

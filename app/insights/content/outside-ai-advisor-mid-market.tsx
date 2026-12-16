import Link from 'next/link';
import { Cta, Review } from '../components';

export default function Body() {
  return (
    <>
      <p>If your company does between $50 million and $500 million in revenue, you already employ people who understand AI. You have an IT team, a finance team and a few operators who’ve been testing tools on their own.</p>
      <p>What these projects usually stall on is politics. Each department sees the project from where it sits, and an outside advisor has no department to protect.</p>

      <h2>A real example: “We should just build it”</h2>
      <p>We talked with a company of about $100 million in revenue that was evaluating strategy software. After sitting through the demo, the IT team said it didn’t look that complicated and they should build it themselves.</p>
      <p>I understand why. They’d seen the interface, and with today’s coding tools they could reproduce an interface in a few weeks. What they hadn’t seen was the years of subject expertise behind the screens: the logic that decides what the software recommends and why. An IT team that’s good at running a company’s systems has no reason to have that expertise.</p>
      <p>There was no malice in it. Good engineers get excited about building, and some of the defensiveness is subconscious. Left alone, that instinct can send a company down a long and expensive road. We go through the trade-offs in <Link href="/insights/build-vs-buy-software">Build vs. buy</Link>.</p>

      <h2>What each department is protecting</h2>
      <ul>
        <li><strong>IT</strong> wants to control what runs on the network, and also wants a chance to tinker. Both are reasonable, and they pull in opposite directions.</li>
        <li><strong>Finance</strong> wants a number it can budget. AI pricing makes that harder, which I’ll come to.</li>
        <li><strong>Operations</strong> wants its own problem solved first and has often already bought a tool on a credit card.</li>
        <li><strong>Leadership</strong> wants to tell the board there’s an AI strategy.</li>
      </ul>
      <p>I call this politics, and I’d rather say so plainly. It’s the reality in most companies.</p>

      <h2>What an outside advisor does</h2>
      <p><strong>Asks the product question.</strong> I come at these projects as a product manager. For each proposed use of AI, I ask what problem it solves and how solving it grows the business. If nobody can answer, the project waits.</p>
      <p><strong>Lets IT do what IT is good at.</strong> The aim is to put your IT team to work on integration, security and data, where they’re strong, and to fill in around the things they haven’t done before.</p>
      <p><strong>Sets up governance early.</strong> Who approves a new tool, what data can go into it, who reviews what it produces. Written on one page, before the third department buys its own chatbot.</p>
      <p><strong>Helps finance read the new pricing.</strong> We’re all used to software sold per seat, per month. AI products are increasingly sold by usage or by the completed job. That can be cheaper or much more expensive, depending on volume, and the comparison isn’t obvious. I help the finance team model the options and what return would justify each.</p>
      <p><strong>Translates between departments.</strong> A lot of the work is explaining to operations why IT’s security objection is legitimate, and to IT why operations can’t wait nine months.</p>

      <h2>Why us and not a big consulting firm</h2>
      <p>I don’t want WRKSTREAM to look or sound like McKinsey. I have nothing against them. For a certain kind of company and a certain size of question, a big firm is the right call.</p>
      <p>But you know the pattern at large firms. A senior partner sells the engagement, and then a team you haven’t met does the work. The deliverable speaks in generalities, and when it’s presented, the people who wrote it leave. Somebody still has to do the thing.</p>
      <p>With us, the person you talk to in the first meeting does the work. We write the plan and then help carry it out: selecting the vendor, setting up the tool, training the team. We’ve built and run our own software company, so we know what breaks after the slides are approved.</p>

      <h2>Why us and not a full-time hire</h2>
      <p>A full-time head of AI is the right move for some companies. Before you open the role, weigh three things.</p>
      <ul>
        <li><strong>Flexibility.</strong> You can bring an outside advisor in for a three-month decision and stop. A hire is a salary whether or not the next project materializes.</li>
        <li><strong>Range.</strong> We work across industries and companies, so we’ve seen the same problem solved several ways. A new hire has seen their last employer’s way.</li>
        <li><strong>Accountability.</strong> We have to prove our worth on every engagement or we aren’t invited back.</li>
      </ul>

      <Cta article="outside-ai-advisor-mid-market" placement="article-M02-mid" />

      <h2>When you don’t need us</h2>
      <p>If one executive owns the AI budget, IT and operations already agree on the first project, and you know what it should return, skip the advisor and start. Call when the same proposal has gone around the leadership table three times without a decision. That’s usually a sign the disagreement is about who owns it, and that’s easier for an outsider to settle.</p>
      <Review>Justin, three checks. The $100M demo story is from your recording, and I’ve kept it anonymous, so confirm the details are ones you can publish. The McKinsey section names the firm once, as your own preference, and describes the big-firm pattern in general terms. Sharpen or soften it to taste. And “the person you talk to in the first meeting does the work” is a promise, so make sure it’s one you want in writing.</Review>
    </>
  );
}

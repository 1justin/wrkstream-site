import Link from 'next/link';
import { Cta, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>If you want more leads and you aren’t making any video yet, start with the cheapest kind: you, your phone and one question a customer asked you this week. A selfie video that exists will do more for you than a brand film you’re still planning.</p>
      <p>This guide sorts the kinds of video by how much effort they take and what each one is good for, so you can pick one and get it out the door.</p>

      <Table caption="Six kinds of business video">
        <thead><tr><th>Kind</th><th>What it’s good for</th><th>Effort</th><th>Watch out for</th></tr></thead>
        <tbody>
          <tr><th>Selfie video</th><td>Answering one customer question. Showing there’s a real person behind the business.</td><td>Ten minutes and a phone</td><td>Rambling. Decide your one point before you press record.</td></tr>
          <tr><th>Customer testimonial</th><td>Proof. A customer says what you’d never get away with saying about yourself.</td><td>One visit or one video call</td><td>Scripted praise. Ask questions and let them talk.</td></tr>
          <tr><th>Screen recording</th><td>Showing how something works: a quote form, a portal, a report</td><td>Fifteen minutes at your desk</td><td>Customer data on screen. Use a sample account.</td></tr>
          <tr><th>Video essay</th><td>Explaining an idea in depth, with your voice over pictures, clips and screens</td><td>A day or more for script and edit</td><td>Length. Cut anything that doesn’t earn its minute.</td></tr>
          <tr><th>Hired production</th><td>The video on your homepage that has to look right for years</td><td>A crew, a budget and a few weeks</td><td>Spending the whole budget on one video nobody updates.</td></tr>
          <tr><th>AI-generated</th><td>Voiceover, b-roll and quick variations of something you already made</td><td>An hour, once you’ve learned the tool</td><td>Passing it off as real people or real customers.</td></tr>
        </tbody>
      </Table>

      <h2>Start with the selfie video</h2>
      <p>You already own the equipment. Hold the phone at eye level, face a window and answer one question in under a minute. “What happens to my rate if I file a glass claim?” is a video. So is “What should I bring to a first meeting?”</p>
      <p>Post it where your customers already are, and put it on the page of your website that covers the same topic. It won’t be polished. It’s still better than the page with no video on it, which is what you have today.</p>

      <h2>Ask a customer to talk</h2>
      <p>A testimonial is the highest-value video most small businesses can make, and it’s the one owners put off longest because asking feels awkward. Pick a customer who has thanked you in writing. Ask three questions: what was going on before you called us, what did we do, and what’s different now. Record the call or stop by with your phone and a microphone.</p>
      <p>Keep their words. If the customer stumbles and then says something true, that’s the clip.</p>

      <h2>Record your screen to show the product</h2>
      <p>If people ask how your quote form, client portal or report works, show them. Screen recordings are quick to make and easy to redo when the software changes. Narrate what you’re clicking and why, the way you would for a new hire.</p>

      <h2>Write a video essay for bigger ideas</h2>
      <p>A video essay is a script read over visuals: photos, clips, charts, screen captures. It suits the topics you’d otherwise write a long article about. It also takes real time, mostly in the script.</p>
      <p>Here’s the advice I’d give anyone making one with a partner like us. Send three or four videos you like. They can be a YouTube channel, a commercial, a scene from a TV show. Then say what you like about each one. Copying a style you admire gets you to a good first draft faster than describing a style from scratch.</p>

      <h2>Hire a crew for the video that has to last</h2>
      <p>Some videos sit on your homepage for three years. For those, hire people who do it for a living. You’ll get better light, better sound and an editor who knows what to cut. Go in with the selfie videos and testimonials you’ve already made, because they show the crew how you talk and what your customers respond to.</p>

      <h2>Use AI where it saves time, and say so</h2>
      <p>The tools for generating voice and video are improving quickly. ElevenLabs makes voiceover. Higgsfield and Seedance generate video clips. They’re useful for narration, background footage and turning one finished video into several shorter ones.</p>
      <p>Don’t use them to invent a customer, a testimonial or a staff member. If a voice or a face is generated, say so in the description. A rough selfie video costs you nothing with viewers. A happy customer who turns out never to have existed costs you their trust.</p>

      <Cta article="business-video-types" placement="article-M04-mid" />

      <h2>What to do this week</h2>
      <ol>
        <li>Write down five questions customers asked you this month.</li>
        <li>Record a one-minute answer to the first one on your phone. Do one take, two at most.</li>
        <li>Post it, and add it to the matching page on your website.</li>
        <li>Email one happy customer and ask for fifteen minutes on camera.</li>
      </ol>
      <p>When you’re ready to improve the picture and the sound, <Link href="/insights/video-equipment-small-business">here’s the short list of equipment worth buying</Link>.</p>
    </>
  );
}

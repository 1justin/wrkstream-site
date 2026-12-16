import Link from 'next/link';
import { Cta, Review, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>You need a camera, a microphone and something to hold the camera still. For most of what a small business will ever shoot, that means the phone in your pocket, an inexpensive tripod and one good microphone. Spend on the microphone first. Viewers will sit through an average picture, and they leave when they can’t hear you.</p>

      <h2>Three levels of kit</h2>
      <Table caption="What to use at each level">
        <thead><tr><th></th><th>Starter</th><th>Next step</th><th>Later</th></tr></thead>
        <tbody>
          <tr><th>Camera</th><td>Your phone</td><td>Your phone, on a tripod</td><td>A dedicated camera, or an action camera for job sites</td></tr>
          <tr><th>Sound</th><td>The phone’s microphone, held close, in a quiet room</td><td>A lavalier, handheld or shotgun microphone</td><td>Two microphones, for interviews</td></tr>
          <tr><th>Light</th><td>A window in front of you</td><td>The same window, at the same time of day</td><td>A soft light you can set up anywhere</td></tr>
          <tr><th>Editing</th><td>Your phone’s camera app, trimmed at both ends</td><td>A simple editor such as CapCut</td><td>An editor, or a partner who edits for you</td></tr>
        </tbody>
      </Table>
      <p>Most owners can stop at the middle column.</p>

      <h2>Pick a microphone for how you shoot</h2>
      <p>There are three kinds worth knowing, and each one suits a different situation.</p>
      <ul>
        <li><strong>Lavalier.</strong> The small clip-on. It gives you the best mix of sound and freedom to move, and it’s discreet on camera. Choose it for talking-head videos and testimonials.</li>
        <li><strong>Handheld.</strong> The kind a reporter holds. The sound is great and it’s hard to get wrong. Everyone can see it, which suits interviews at an event and looks odd at your desk.</li>
        <li><strong>Shotgun.</strong> It mounts on the camera or a pole and picks up whatever it points at. Nothing is clipped to you, so you can move naturally. Step outside its range or turn away, though, and the sound drops off.</li>
      </ul>
      <p>If you record at a desk, the microphone you use for video calls or a podcast will do the job too.</p>
      <Review>Justin, the microphone trade-offs are yours from the recording. I left out prices and brand names because they change monthly. Add the specific tripod and mic you use if you want this to rank for product searches.</Review>

      <h2>Cameras beyond the phone</h2>
      <p>Dedicated cameras give you a softer background and better results in low light. Action cameras survive job sites, trucks and weather. Both add batteries, memory cards and settings to learn. Buy one when you can name the shot your phone couldn’t get. Until then, the phone wins because it’s with you when something worth filming happens.</p>

      <h2>Software</h2>
      <p>Start in your phone’s camera app and trim the beginning and end. When you want captions, titles or cuts between clips, move to an editor. I point people to CapCut because it’s the easiest to pick up and there’s a tutorial for anything you want to do with it. AI assistants are also getting better at helping with an edit. You can describe the cut you want and let the tool do a first pass.</p>

      <h2>A checklist before you press record</h2>
      <ol>
        <li>Wipe the lens.</li>
        <li>Put the phone on the tripod at eye level.</li>
        <li>Face the window. Never sit with it behind you.</li>
        <li>Turn off anything that hums: the fan, the fridge, the printer.</li>
        <li>Record ten seconds and play it back with headphones.</li>
        <li>Say your one point first, then explain it.</li>
      </ol>

      <Cta article="video-equipment-small-business" placement="article-M05-mid" />

      <h2>Where to go from here</h2>
      <p>Equipment is the smaller decision. What to film matters more, and <Link href="/insights/business-video-types">this guide to the kinds of video a business can make</Link> will help you choose a first one.</p>
    </>
  );
}

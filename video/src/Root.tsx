import { Composition, staticFile } from 'remotion';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import { AgencyExplainer, FPS } from './AgencyExplainer';

export const Root = () => (
  <Composition
    id="AgencyExplainer"
    component={AgencyExplainer}
    fps={FPS}
    width={1920}
    height={1080}
    durationInFrames={FPS * 70}
    defaultProps={{ audioSeconds: 66 }}
    // The video's length follows the voiceover file, so swapping in a new
    // recording (public/voiceover.mp3) re-times every scene automatically.
    calculateMetadata={async () => {
      const audioSeconds = await getAudioDurationInSeconds(staticFile('voiceover.mp3'));
      return { durationInFrames: Math.ceil((audioSeconds + 1.5) * FPS), props: { audioSeconds } };
    }}
  />
);

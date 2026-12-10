import { Composition, Still, staticFile } from 'remotion';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import { AgencyExplainer, Cover, FPS, INTRO } from './AgencyExplainer';

export const Root = () => (
  <>
    <Composition
      id="AgencyExplainer"
      component={AgencyExplainer}
      fps={FPS}
      width={1920}
      height={1080}
      durationInFrames={FPS * 70}
      defaultProps={{ audioSeconds: 66 }}
      // The video's length follows the voiceover file (plus the cover intro).
      calculateMetadata={async () => {
        const audioSeconds = await getAudioDurationInSeconds(staticFile('voiceover.mp3'));
        return { durationInFrames: INTRO + Math.ceil((audioSeconds + 1.5) * FPS), props: { audioSeconds } };
      }}
    />
    {/* Poster image for the website: npm run poster */}
    <Still id="Cover" component={Cover} width={1920} height={1080} />
  </>
);

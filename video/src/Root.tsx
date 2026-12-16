import { Composition, Still, staticFile } from 'remotion';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import { AgencyExplainer, Cover } from './AgencyExplainer';
import { MoveInCover, MoveInExplainer } from './MoveInExplainer';
import { EnvironmentalCover, EnvironmentalExplainer } from './EnvironmentalExplainer';
import { DigitalCover, DigitalExplainer } from './DigitalExplainer';
import { FPS, INTRO } from './kit';

// The video's length follows its voiceover file (plus the cover intro).
const lengthFrom = (file: string) => async () => {
  const audioSeconds = await getAudioDurationInSeconds(staticFile(file));
  return { durationInFrames: INTRO + Math.ceil((audioSeconds + 1.5) * FPS), props: { audioSeconds } };
};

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
      calculateMetadata={lengthFrom('voiceover.mp3')}
    />
    <Composition
      id="MoveInExplainer"
      component={MoveInExplainer}
      fps={FPS}
      width={1920}
      height={1080}
      durationInFrames={FPS * 102}
      defaultProps={{ audioSeconds: 99.5 }}
      calculateMetadata={lengthFrom('move-in-voiceover.mp3')}
    />
    <Composition
      id="EnvironmentalExplainer"
      component={EnvironmentalExplainer}
      fps={FPS}
      width={1920}
      height={1080}
      durationInFrames={FPS * 77}
      defaultProps={{ audioSeconds: 74.5 }}
      calculateMetadata={lengthFrom('environmental-voiceover.mp3')}
    />
    <Composition
      id="DigitalExplainer"
      component={DigitalExplainer}
      fps={FPS}
      width={1920}
      height={1080}
      durationInFrames={FPS * 84}
      defaultProps={{ audioSeconds: 81.4 }}
      calculateMetadata={lengthFrom('digital-experiences-voiceover.mp3')}
    />
    {/* Poster images for the website: npm run poster / npm run poster:move-in */}
    <Still id="Cover" component={Cover} width={1920} height={1080} />
    <Still id="MoveInCover" component={MoveInCover} width={1920} height={1080} />
    <Still id="EnvironmentalCover" component={EnvironmentalCover} width={1920} height={1080} />
    <Still id="DigitalCover" component={DigitalCover} width={1920} height={1080} />
  </>
);

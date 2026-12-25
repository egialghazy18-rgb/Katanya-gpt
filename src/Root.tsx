import {Composition} from 'remotion';
import {Video, TOTAL} from './engine/render/Video';

// The kit's story simulation remains at 30 ticks/second internally. Video.tsx
// maps Remotion's 60 fps frame clock to that 30 fps simulation without speeding
// up the narration or staging. Doubling frame count preserves real duration.
const TOTAL_60 = Math.ceil(TOTAL * 2);

export const Root = () => (
  <>
    <Composition
      id="Video"
      component={Video}
      durationInFrames={TOTAL_60}
      fps={60}
      width={1080}
      height={1920}
    />
    <Composition
      id="Preview"
      component={Video}
      durationInFrames={TOTAL_60}
      fps={60}
      width={540}
      height={960}
    />
  </>
);

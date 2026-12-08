import React from 'react';
import {Composition} from 'remotion';
import {Reel, ReelProps, starts} from './Reel';
import {W, H, FPS} from './theme';

const fallback: ReelProps = {
  id: 'preview',
  overlap: 14,
  voiceDelay: 6,
  scenes: [
    {type: 'hook', image: 'C13-S01.jpg', kicker: 'Hair fall · Ayurveda', title: 'Ayurveda പറയുന്നു:\nമുടി *ഉള്ളിൽ നിന്ന്.*', sub: 'Hair fall-നെ Ayurveda കാണുന്ന രീതി.', frames: 120},
    {type: 'follow', frames: 90},
  ],
};

export const Root: React.FC = () => (
  <Composition
    id="Reel"
    component={Reel}
    width={W}
    height={H}
    fps={FPS}
    durationInFrames={300}
    defaultProps={fallback}
    calculateMetadata={({props}) => ({durationInFrames: Math.max(1, starts(props).total)})}
  />
);

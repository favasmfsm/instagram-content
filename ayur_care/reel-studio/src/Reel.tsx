import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import {SCENES, Scene} from './scenes';
import {colors, fonts} from './theme';

export type TimedScene = Scene & {frames: number; voice?: string};
export type ReelProps = {
  id: string;
  scenes: TimedScene[];
  music?: string;
  musicVolume?: number;
  overlap: number; // frames two scenes overlap during the transition
  voiceDelay: number; // frames after a scene starts before its voice line
};

export const starts = (p: ReelProps) => {
  const s: number[] = [];
  let t = 0;
  p.scenes.forEach((sc, i) => {
    s.push(t);
    t += sc.frames - (i < p.scenes.length - 1 ? p.overlap : 0);
  });
  return {starts: s, total: t};
};

/** Scene wrapper: wipes in from the right with a soft fade (like a swipe). */
const Enter: React.FC<{overlap: number; first: boolean; children: React.ReactNode}> = ({overlap, first, children}) => {
  const frame = useCurrentFrame();
  if (first) return <>{children}</>;
  const t = interpolate(frame, [0, overlap], [0, 1], {extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  return (
    <AbsoluteFill style={{clipPath: `inset(0 0 0 ${(1 - t) * 100}%)`, transform: `translateX(${(1 - t) * 120}px)`}}>
      {children}
    </AbsoluteFill>
  );
};

const TopBar: React.FC<{index: number; count: number; startOf: number[]; frames: number[]; light: boolean; label: boolean}> = ({index, count, startOf, frames, light, label}) => {
  const frame = useCurrentFrame();
  const c = light ? 'rgba(255,255,255,' : 'rgba(35,75,55,';
  return (
    <div style={{position: 'absolute', top: 70, left: 60, right: 60}}>
      <div style={{display: 'flex', gap: 10}}>
        {Array.from({length: count}).map((_, i) => {
          const fill = i < index ? 1 : i > index ? 0 : interpolate(frame, [startOf[i], startOf[i] + frames[i]], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <div key={i} style={{flex: 1, height: 7, borderRadius: 4, background: `${c}0.3)`, overflow: 'hidden'}}>
              <div style={{width: `${fill * 100}%`, height: '100%', background: `${c}0.95)`}} />
            </div>
          );
        })}
      </div>
      <div style={{marginTop: 22, opacity: label ? 1 : 0, fontFamily: fonts.label, fontWeight: 700, fontSize: 26, letterSpacing: '0.16em', color: `${c}0.95)`, textShadow: light ? '0 2px 12px rgba(0,0,0,0.35)' : 'none'}}>
        DR FARSANA'S AYUR CARE
      </div>
    </div>
  );
};

export const Reel: React.FC<ReelProps> = (props) => {
  const frame = useCurrentFrame();
  const {starts: st} = starts(props);
  const frames = props.scenes.map((s) => s.frames);
  // which scene "owns" the top bar right now
  let current = 0;
  st.forEach((s, i) => {
    if (frame >= s + (i > 0 ? props.overlap / 2 : 0)) current = i;
  });
  const cur = props.scenes[current];
  const barOnPhoto = !!cur.image && cur.type !== 'checklist';

  return (
    <AbsoluteFill style={{background: colors.forestDeep}}>
      {props.scenes.map((sc, i) => {
        const Comp = SCENES[sc.type];
        return (
          <Sequence key={i} from={st[i]} durationInFrames={sc.frames} name={`${sc.slide || i + 1} ${sc.type}`}>
            <Enter overlap={props.overlap} first={i === 0}>
              <Comp scene={sc} dur={sc.frames} />
            </Enter>
          </Sequence>
        );
      })}
      {cur.type !== 'follow' && (
        <TopBar index={current} count={props.scenes.length} startOf={st} frames={frames} light={barOnPhoto} label={cur.type !== 'hook'} />
      )}
      {props.scenes.map((sc, i) =>
        sc.voice ? (
          <Sequence key={`v${i}`} from={st[i] + (i > 0 ? props.overlap : 0) + props.voiceDelay} name={`voice ${sc.slide || i + 1}`}>
            <Audio src={staticFile(sc.voice)} />
          </Sequence>
        ) : null,
      )}
      {props.music && <Audio src={staticFile(props.music)} volume={props.musicVolume ?? 0.12} loop />}
    </AbsoluteFill>
  );
};

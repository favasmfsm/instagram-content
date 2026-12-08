import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig, Img, staticFile, Easing} from 'remotion';
import {colors, fonts} from './theme';

export const useSpring = (delay: number, config = {damping: 200, stiffness: 120, mass: 0.8}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config});
};

/** Fade + rise into place. */
export const Rise: React.FC<{delay?: number; distance?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({
  delay = 0,
  distance = 40,
  style,
  children,
}) => {
  const p = useSpring(delay);
  return (
    <div style={{opacity: p, transform: `translateY(${(1 - p) * distance}px)`, ...style}}>{children}</div>
  );
};

/** Slow Ken Burns move on a photo that always covers its box. */
export const KenBurns: React.FC<{
  src: string;
  duration: number;
  from?: number;
  to?: number;
  panX?: number;
  panY?: number;
  style?: React.CSSProperties;
  focus?: string;
}> = ({src, duration, from = 1.06, to = 1.18, panX = 0, panY = -20, style, focus = 'center'}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, duration], [0, 1], {extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
  const scale = from + (to - from) * t;
  return (
    <div style={{position: 'absolute', overflow: 'hidden', ...style}}>
      <Img
        src={staticFile(`photos/${src}`)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: focus,
          transform: `scale(${scale}) translate(${panX * t}px, ${panY * t}px)`,
        }}
      />
    </div>
  );
};

/**
 * Animated headline. Wrap words in *asterisks* to accent them
 * (italic serif in the accent colour). "\n" forces a new line.
 */
export const Headline: React.FC<{
  text: string;
  delay?: number;
  size?: number;
  color?: string;
  accent?: string;
  stagger?: number;
  align?: 'left' | 'center';
  lineHeight?: number;
}> = ({text, delay = 0, size = 92, color = colors.forest, accent = colors.leaf, stagger = 3, align = 'left', lineHeight = 1.18}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const lines = text.split('\n');
  let idx = 0;
  return (
    <div style={{fontFamily: fonts.display, fontSize: size, lineHeight, color, fontWeight: 700, textAlign: align}}>
      {lines.map((line, li) => {
        const parts = line.split(/(\*[^*]+\*)/g).filter(Boolean);
        return (
          <div key={li} style={{display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start', columnGap: size * 0.26}}>
            {(() => {
              // split into words on spaces; a word may mix accented and plain pieces (e.g. *Pitta*-യും)
              const words: {t: string; a: boolean}[][] = [[]];
              parts.forEach((part) => {
                const a = part.startsWith('*') && part.endsWith('*');
                const clean = a ? part.slice(1, -1) : part;
                clean.split(/( )/).forEach((piece) => {
                  if (piece === ' ') words.push([]);
                  else if (piece) words[words.length - 1].push({t: piece, a});
                });
              });
              return words
                .filter((w) => w.length)
                .map((w, wi) => {
                  const d = delay + idx++ * stagger;
                  const p = spring({frame: frame - d, fps, config: {damping: 18, stiffness: 140, mass: 0.7}});
                  const o = interpolate(frame - d, [0, 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
                  return (
                    <span
                      key={wi}
                      style={{
                        display: 'inline-block',
                        opacity: o,
                        transform: `translateY(${(1 - p) * size * 0.55}px) rotate(${(1 - p) * 2}deg)`,
                        filter: `blur(${(1 - o) * 6}px)`,
                      }}
                    >
                      {w.map((seg, si) => (
                        <span
                          key={si}
                          style={{fontStyle: seg.a ? 'italic' : 'normal', fontWeight: seg.a ? 600 : 700, color: seg.a ? accent : color}}
                        >
                          {seg.t}
                        </span>
                      ))}
                    </span>
                  );
                });
            })()}
          </div>
        );
      })}
    </div>
  );
};

export const Kicker: React.FC<{text: string; delay?: number; color?: string}> = ({text, delay = 0, color = colors.leaf}) => {
  const p = useSpring(delay);
  return (
    <div
      style={{
        fontFamily: fonts.label,
        fontWeight: 700,
        fontSize: 30,
        letterSpacing: `${0.12 + (1 - p) * 0.25}em`,
        color,
        opacity: p,
        textTransform: 'uppercase',
      }}
    >
      {text}
    </div>
  );
};

export const GrowLine: React.FC<{delay?: number; width?: number; color?: string}> = ({delay = 0, width = 110, color = colors.gold}) => {
  const p = useSpring(delay);
  return <div style={{width: width * p, height: 6, borderRadius: 3, background: color}} />;
};

export const Logo: React.FC<{size: number; style?: React.CSSProperties}> = ({size, style}) => (
  <Img
    src={staticFile('logo.png')}
    style={{width: size, height: size, borderRadius: '50%', boxShadow: '0 10px 30px rgba(0,0,0,0.25)', ...style}}
  />
);

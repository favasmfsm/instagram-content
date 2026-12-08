import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {colors, fonts, W, H} from './theme';
import {Headline, Kicker, KenBurns, Rise, GrowLine, Logo, useSpring} from './anim';

export type Item = {h: string; t?: string};
export type Scene = {
  type: 'hook' | 'point' | 'list' | 'myth' | 'checklist' | 'follow';
  slide?: string;
  image?: string;
  focus?: string;
  theme?: 'light' | 'dark';
  kicker?: string;
  title?: string;
  sub?: string;
  body?: string;
  body2?: string;
  tip?: string;
  tipLabel?: string;
  chips?: string[];
  items?: Item[];
  myth?: string;
  fact?: string;
  note?: string;
  titleSize?: number;
};
export type SceneProps = {scene: Scene; dur: number};

const PAD = 90;
const PHOTO_H = 900;

const bodyStyle = (color: string): React.CSSProperties => ({
  fontFamily: fonts.body,
  fontSize: 44,
  lineHeight: 1.5,
  color,
  fontWeight: 400,
});

const Leaf: React.FC<{x: number; y: number; size: number; rot: number; opacity: number}> = ({x, y, size, rot, opacity}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg)`, opacity}}>
    <path d="M50 4 C82 22 90 62 50 96 C10 62 18 22 50 4 Z" fill={colors.sage} />
    <path d="M50 12 L50 90" stroke={colors.leaf} strokeWidth="3" />
  </svg>
);

/** Used when a slide has no photo: forest gradient, drifting leaves, faint logo. */
const BrandHeader: React.FC<{dur: number}> = ({dur}) => {
  const frame = useCurrentFrame();
  const t = frame / Math.max(1, dur);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: PHOTO_H + 120, overflow: 'hidden', background: `radial-gradient(circle at 70% 35%, ${colors.leaf} 0%, ${colors.forest} 45%, ${colors.forestDeep} 100%)`}}>
      <Leaf x={640 + t * 30} y={120 - t * 20} size={420} rot={-28 + t * 8} opacity={0.22} />
      <Leaf x={80 - t * 20} y={430 + t * 25} size={260} rot={38 - t * 10} opacity={0.14} />
      <Leaf x={420} y={560 - t * 30} size={170} rot={-8 + t * 14} opacity={0.12} />
      <div style={{position: 'absolute', left: W / 2 - 150, top: 330, opacity: 0.9, transform: `scale(${1 + t * 0.05})`}}>
        <Logo size={300} />
      </div>
    </div>
  );
};

/** Photo on top, cream or forest panel sliding up underneath. */
const Split: React.FC<{scene: Scene; dur: number; children: React.ReactNode}> = ({scene, dur, children}) => {
  const dark = scene.theme === 'dark';
  const p = useSpring(0, {damping: 200, stiffness: 90, mass: 1});
  return (
    <AbsoluteFill style={{background: dark ? colors.forest : colors.cream}}>
      {scene.image ? (
        <KenBurns src={scene.image} duration={dur} focus={scene.focus} style={{left: 0, top: 0, width: W, height: PHOTO_H + 120}} />
      ) : (
        <BrandHeader dur={dur} />
      )}
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 300, background: 'linear-gradient(180deg, rgba(24,52,39,0.55), rgba(24,52,39,0))'}} />
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: PHOTO_H - 60 + (1 - p) * 300,
          width: W,
          height: H,
          background: dark ? colors.forest : colors.cream,
          borderTopLeftRadius: 64,
          borderTopRightRadius: 64,
          boxShadow: '0 -20px 60px rgba(0,0,0,0.18)',
        }}
      />
      <div style={{position: 'absolute', left: PAD, right: PAD, top: PHOTO_H + 40, display: 'flex', flexDirection: 'column', gap: 34}}>
        {children}
      </div>
    </AbsoluteFill>
  );
};

const Chips: React.FC<{chips: string[]; delay: number; dark?: boolean}> = ({chips, delay, dark}) => (
  <div style={{display: 'flex', gap: 18, flexWrap: 'wrap'}}>
    {chips.map((c, i) => (
      <Rise key={c} delay={delay + i * 5} distance={20}>
        <div
          style={{
            fontFamily: fonts.body,
            fontSize: 34,
            padding: '14px 32px',
            borderRadius: 40,
            background: dark ? 'rgba(255,255,255,0.12)' : colors.sage,
            color: dark ? colors.cream : colors.forest,
          }}
        >
          {c}
        </div>
      </Rise>
    ))}
  </div>
);

const TipCard: React.FC<{label?: string; text: string; delay: number; dark?: boolean}> = ({label = 'Tip', text, delay, dark}) => {
  const p = useSpring(delay, {damping: 16, stiffness: 120, mass: 0.8});
  return (
    <div
      style={{
        transform: `translateX(${(1 - p) * -80}px) scale(${0.96 + p * 0.04})`,
        opacity: Math.min(1, p * 1.4),
        background: dark ? 'rgba(255,255,255,0.1)' : colors.white,
        borderRadius: 32,
        padding: '30px 38px',
        display: 'flex',
        gap: 22,
        alignItems: 'baseline',
        boxShadow: dark ? 'none' : '0 12px 40px rgba(35,75,55,0.10)',
        borderLeft: `8px solid ${colors.gold}`,
      }}
    >
      <span style={{fontFamily: fonts.label, fontWeight: 700, fontSize: 38, color: dark ? colors.gold : colors.leaf}}>{label}</span>
      <span style={{...bodyStyle(dark ? colors.cream : colors.ink), fontSize: 40}}>{text}</span>
    </div>
  );
};

export const Hook: React.FC<SceneProps> = ({scene, dur}) => {
  const frame = useCurrentFrame();
  const swipe = interpolate(frame % 40, [0, 20, 40], [0, 16, 0]);
  return (
    <AbsoluteFill style={{background: colors.forestDeep}}>
      {scene.image && <KenBurns src={scene.image} duration={dur} from={1.15} to={1.03} panY={10} focus={scene.focus} style={{inset: 0}} />}
      <AbsoluteFill
        style={{background: 'linear-gradient(180deg, rgba(24,52,39,0.35) 0%, rgba(24,52,39,0.05) 30%, rgba(24,52,39,0.55) 55%, rgba(24,52,39,0.95) 85%)'}}
      />
      <Rise delay={2} style={{position: 'absolute', left: PAD, top: 200}}>
        <Logo size={170} />
      </Rise>
      <div style={{position: 'absolute', left: PAD, right: PAD, bottom: 380, display: 'flex', flexDirection: 'column', gap: 36}}>
        {scene.kicker && <Kicker text={scene.kicker} delay={6} color={colors.gold} />}
        <Headline text={scene.title || ''} delay={10} size={scene.titleSize || 118} color={colors.cream} accent={colors.gold} stagger={4} />
        {scene.sub && (
          <Rise delay={30}>
            <div style={{...bodyStyle(colors.cream), fontSize: 48}}>{scene.sub}</div>
          </Rise>
        )}
      </div>
      <Rise delay={40} style={{position: 'absolute', right: PAD, bottom: 300}}>
        <div style={{fontFamily: fonts.body, fontSize: 36, color: colors.cream, display: 'flex', gap: 18, alignItems: 'center'}}>
          കാണൂ <span style={{display: 'inline-block', transform: `translateX(${swipe}px)`}}>⟶</span>
        </div>
      </Rise>
    </AbsoluteFill>
  );
};

export const Point: React.FC<SceneProps> = ({scene, dur}) => {
  const dark = scene.theme === 'dark';
  const ink = dark ? colors.cream : colors.ink;
  return (
    <Split scene={scene} dur={dur}>
      {scene.kicker && <Kicker text={scene.kicker} delay={8} color={dark ? colors.gold : colors.leaf} />}
      <Headline text={scene.title || ''} delay={12} size={scene.titleSize || 88} color={dark ? colors.cream : colors.forest} accent={dark ? colors.gold : colors.leaf} />
      {scene.body && (
        <Rise delay={24}>
          <div style={bodyStyle(ink)}>{scene.body}</div>
        </Rise>
      )}
      {scene.body2 && (
        <>
          <GrowLine delay={34} />
          <Rise delay={40}>
            <div style={bodyStyle(ink)}>{scene.body2}</div>
          </Rise>
        </>
      )}
      {scene.tip && <TipCard label={scene.tipLabel} text={scene.tip} delay={44} dark={dark} />}
      {scene.chips && <Chips chips={scene.chips} delay={52} dark={dark} />}
    </Split>
  );
};

export const List: React.FC<SceneProps> = ({scene, dur}) => {
  const dark = scene.theme !== 'light';
  const items = scene.items || [];
  const step = Math.max(12, Math.min(40, Math.floor((dur - 70) / Math.max(1, items.length))));
  return (
    <Split scene={{...scene, theme: dark ? 'dark' : 'light'}} dur={dur}>
      {scene.kicker && <Kicker text={scene.kicker} delay={8} color={dark ? colors.gold : colors.leaf} />}
      <Headline text={scene.title || ''} delay={12} size={80} color={dark ? colors.cream : colors.forest} accent={dark ? colors.gold : colors.leaf} />
      <div style={{display: 'flex', flexDirection: 'column', gap: 30, marginTop: 6}}>
        {items.map((it, i) => (
          <Rise key={i} delay={30 + i * step} distance={50}>
            <div style={{display: 'flex', gap: 34, alignItems: 'flex-start'}}>
              <div style={{fontFamily: fonts.display, fontSize: 64, color: colors.gold, lineHeight: 1, width: 80, flexShrink: 0}}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <div>
                <div style={{fontFamily: fonts.body, fontWeight: 700, fontSize: 46, color: dark ? colors.cream : colors.forest}}>{it.h}</div>
                {it.t && <div style={{...bodyStyle(dark ? 'rgba(243,245,238,0.85)' : colors.inkSoft), fontSize: 38, marginTop: 4}}>{it.t}</div>}
              </div>
            </div>
          </Rise>
        ))}
      </div>
    </Split>
  );
};

export const Myth: React.FC<SceneProps> = ({scene, dur}) => {
  const frame = useCurrentFrame();
  const strikeAt = Math.round(dur * 0.32);
  const factAt = strikeAt + 14;
  const strike = interpolate(frame, [strikeAt, strikeAt + 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const fact = useSpring(factAt, {damping: 15, stiffness: 110, mass: 0.9});
  const card: React.CSSProperties = {borderRadius: 36, padding: '38px 44px', display: 'flex', flexDirection: 'column', gap: 20};
  const label = (txt: string, c: string): React.CSSProperties => ({fontFamily: fonts.label, fontWeight: 700, fontSize: 30, letterSpacing: '0.14em', color: c});
  return (
    <Split scene={{...scene, theme: 'light'}} dur={dur}>
      <Headline text={scene.title || 'Myth vs *Fact*'} delay={8} size={84} />
      <Rise delay={18}>
        <div style={{...card, background: colors.sage}}>
          <div style={label('MYTH', colors.forest)}>✕ MYTH</div>
          <div style={{position: 'relative', ...bodyStyle(colors.ink), opacity: 1 - strike * 0.45}}>
            {scene.myth}
            <div style={{position: 'absolute', left: 0, top: '50%', height: 5, width: `${strike * 100}%`, background: '#B4533C', borderRadius: 3}} />
          </div>
        </div>
      </Rise>
      <div style={{...card, background: colors.forest, opacity: fact, transform: `translateY(${(1 - fact) * 90}px) rotateX(${(1 - fact) * 30}deg)`}}>
        <div style={label('FACT', colors.gold)}>✓ FACT</div>
        <div style={bodyStyle(colors.cream)}>{scene.fact}</div>
      </div>
    </Split>
  );
};

export const Checklist: React.FC<SceneProps> = ({scene, dur}) => {
  const frame = useCurrentFrame();
  const items = scene.items || [];
  const step = Math.max(8, Math.min(24, Math.floor((dur - 80) / Math.max(1, items.length))));
  const bookmark = useSpring(30 + items.length * step, {damping: 10, stiffness: 160, mass: 0.6});
  return (
    <AbsoluteFill style={{background: colors.sage}}>
      {scene.image && (
        <KenBurns src={scene.image} duration={dur} focus={scene.focus} style={{left: W - PAD - 300, top: 230, width: 300, height: 300, borderRadius: 150}} />
      )}
      <div style={{position: 'absolute', left: PAD, right: PAD, top: 250, display: 'flex', flexDirection: 'column', gap: 30}}>
        {scene.kicker && <Kicker text={scene.kicker} delay={4} />}
        <div style={{width: 560}}>
          <Headline text={scene.title || ''} delay={8} size={82} />
        </div>
        <div style={{background: colors.white, borderRadius: 40, padding: '30px 46px', marginTop: 70, boxShadow: '0 16px 50px rgba(35,75,55,0.10)'}}>
          {items.map((it, i) => {
            const d = 26 + i * step;
            const tick = interpolate(frame - d, [0, 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            return (
              <Rise key={i} delay={d} distance={24}>
                <div style={{display: 'flex', gap: 30, alignItems: 'center', padding: '24px 0', borderBottom: i < items.length - 1 ? '2px solid #EDF0EA' : 'none'}}>
                  <div style={{width: 54, height: 54, borderRadius: 27, background: colors.leaf, color: colors.white, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, transform: `scale(${tick})`, flexShrink: 0}}>
                    ✓
                  </div>
                  <div style={{...bodyStyle(colors.ink), fontSize: 42}}>{it.h}</div>
                </div>
              </Rise>
            );
          })}
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, transform: `scale(${0.8 + bookmark * 0.2})`, opacity: bookmark, transformOrigin: 'left center'}}>
            <svg width="34" height="44" viewBox="0 0 34 44"><path d="M0 0h34v44L17 32 0 44z" fill={colors.forest} /></svg>
            <span style={{fontFamily: fonts.body, fontSize: 40, color: colors.forest}}>Save this for later</span>
          </div>
        </div>
        {scene.note && (
          <Rise delay={50 + items.length * step}>
            <div style={{fontFamily: fonts.body, fontSize: 30, color: colors.inkSoft}}>{scene.note}</div>
          </Rise>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Follow: React.FC<SceneProps> = ({scene}) => {
  const frame = useCurrentFrame();
  const logo = useSpring(2, {damping: 12, stiffness: 100, mass: 0.9});
  const pulse = 1 + Math.sin(frame / 7) * 0.03;
  const ring = interpolate(frame % 45, [0, 45], [0, 1]);
  return (
    <AbsoluteFill style={{background: colors.cream, alignItems: 'center'}}>
      <div style={{position: 'absolute', top: 360, width: 420, height: 420, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{position: 'absolute', width: 420, height: 420, borderRadius: 210, border: `4px solid ${colors.gold}`, transform: `scale(${1 + ring * 0.35})`, opacity: (1 - ring) * logo}} />
        <Logo size={400} style={{transform: `scale(${logo})`}} />
      </div>
      <div style={{position: 'absolute', top: 900, left: PAD, right: PAD, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
        <Headline text={scene.title || 'ഇനി ഈ Page വീണ്ടും\nകണ്ടെന്ന് വരില്ല.'} delay={14} size={76} align="center" />
        <Rise delay={34}>
          <div style={{fontFamily: fonts.body, fontSize: 46, color: colors.leaf}}>{scene.sub || 'Follow ചെയ്ത് വെച്ചോളൂ.'}</div>
        </Rise>
        <Rise delay={44}>
          <div style={{marginTop: 20, background: colors.forest, color: colors.white, fontFamily: fonts.body, fontSize: 44, padding: '28px 70px', borderRadius: 60, transform: `scale(${pulse})`}}>
            Follow ചെയ്യൂ
          </div>
        </Rise>
      </div>
      <Rise delay={54} style={{position: 'absolute', bottom: 320, textAlign: 'center'}}>
        <div style={{fontFamily: fonts.display, fontSize: 48, color: colors.forest}}>Dr Farsana's Ayur Care</div>
        <div style={{fontFamily: fonts.label, fontWeight: 700, fontSize: 28, letterSpacing: '0.2em', color: colors.leaf, marginTop: 10}}>SKIN. HAIR. AYURVEDA.</div>
      </Rise>
    </AbsoluteFill>
  );
};

export const SCENES = {hook: Hook, point: Point, list: List, myth: Myth, checklist: Checklist, follow: Follow};

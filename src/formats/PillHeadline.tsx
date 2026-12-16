import React from 'react';
import {AbsoluteFill, Audio, Sequence, useCurrentFrame} from 'remotion';
import {FONT, fade, pop} from '../lib/motion';
import type {PillHeadlineProps} from '../types';

/**
 * PillHeadline — pastel gradient with floating shapes; the headline is built
 * word by word as coloured pills, a checklist pops in item by item, a dark
 * interlude carries the twist, and it ends on a giant DONE stamp. Playful,
 * creator-economy energy.
 */

const INK = '#171717';

const Pastel: React.FC = () => {
  const f = useCurrentFrame();
  const shapes = [
    {x: 90, y: 300, s: 70, c: '#fda4af', r: 18},
    {x: 900, y: 240, s: 54, c: '#93c5fd', r: 50},
    {x: 840, y: 1500, s: 84, c: '#fcd34d', r: 24},
    {x: 120, y: 1580, s: 48, c: '#86efac', r: 50},
    {x: 940, y: 900, s: 40, c: '#c4b5fd', r: 12},
    {x: 60, y: 980, s: 44, c: '#fdba74', r: 50},
  ];
  return (
    <AbsoluteFill style={{
      background: 'linear-gradient(165deg, #fdf2f8 0%, #eef2ff 55%, #ecfdf5 100%)',
    }}>
      {shapes.map((s, i) => (
        <div key={i} style={{
          position: 'absolute', left: s.x, top: s.y + Math.sin((f + i * 30) / 26) * 18,
          width: s.s, height: s.s, background: s.c, opacity: 0.75,
          borderRadius: s.r === 50 ? '50%' : s.r,
          transform: `rotate(${f / 4 + i * 40}deg)`,
        }} />
      ))}
    </AbsoluteFill>
  );
};

const Pill: React.FC<{
  text: string; bg: string; color?: string; delay: number; size?: number;
}> = ({text, bg, color = 'white', delay, size = 80}) => {
  const f = useCurrentFrame();
  return (
    <span style={{
      display: 'inline-block', background: bg, color, borderRadius: 999,
      padding: '12px 40px', fontSize: size, fontWeight: 900, fontFamily: FONT,
      transform: `scale(${pop(f, delay)}) rotate(${(delay % 3) - 1}deg)`,
      opacity: fade(f, delay, delay + 8), margin: 8,
      boxShadow: '0 16px 34px rgba(60,45,90,0.20)',
    }}>{text}</span>
  );
};

const Hook: React.FC<{p: PillHeadlineProps}> = ({p}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{
        position: 'absolute', top: 240, width: '100%', textAlign: 'center',
        color: '#6b7280', fontSize: 44, fontWeight: 800, letterSpacing: 7,
        fontFamily: FONT, opacity: fade(f, 0, 14),
      }}>{p.kicker}</div>
      <div style={{
        position: 'absolute', top: 370, width: '100%', textAlign: 'center',
        lineHeight: 1.55, padding: '0 60px', boxSizing: 'border-box',
      }}>
        {p.pills.map((pill, i) => (
          <Pill key={pill.text} text={pill.text} bg={pill.bg} color={pill.color}
            delay={8 + i * 13} />
        ))}
      </div>
      <div style={{
        position: 'absolute', top: 1080, width: '100%', display: 'flex',
        flexDirection: 'column', alignItems: 'center', gap: 24, fontFamily: FONT,
      }}>
        {p.checklist.map((item, i) => (
          <div key={item} style={{
            background: 'white', color: INK, borderRadius: 28,
            padding: '24px 54px', fontSize: 54, fontWeight: 800,
            boxShadow: '0 22px 48px rgba(60,45,90,0.16)',
            opacity: fade(f, 62 + i * 20, 76 + i * 20),
            transform: `translateY(${(1 - pop(f, 62 + i * 20)) * 90}px)`,
          }}>
            <span style={{color: '#16a34a'}}>✓</span> {item}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Interlude: React.FC<{p: PillHeadlineProps}> = ({p}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0b10'}}>
      <div style={{
        position: 'absolute', top: 620, width: '100%', textAlign: 'center',
        padding: '0 90px', boxSizing: 'border-box',
      }}>
        <div style={{
          color: '#a3e635', fontSize: 110, fontWeight: 900, fontFamily: FONT,
          lineHeight: 1.1, textShadow: '0 0 60px rgba(163,230,53,0.45)',
          opacity: fade(f, 6, 26),
          transform: `scale(${0.92 + 0.08 * pop(f, 6)})`,
        }}>{p.sectionTitle}</div>
        <div style={{
          color: '#d4d4d8', fontSize: 58, fontWeight: 700, fontFamily: FONT,
          marginTop: 44, lineHeight: 1.3, opacity: fade(f, 40, 60),
        }}>{p.sectionLine}</div>
      </div>
    </AbsoluteFill>
  );
};

const Ending: React.FC<{p: PillHeadlineProps}> = ({p}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{
        position: 'absolute', top: 520, left: 140, width: 800, textAlign: 'center',
        color: '#16a34a', fontSize: 190, fontWeight: 900, fontFamily: FONT,
        border: '16px solid #16a34a', borderRadius: 36, padding: '10px 0',
        background: 'rgba(255,255,255,0.65)',
        transform: `rotate(-7deg) scale(${pop(f, 16)})`, opacity: fade(f, 16, 24),
      }}>{p.stamp}</div>
      <div style={{
        position: 'absolute', top: 980, width: '100%', textAlign: 'center',
        color: INK, fontSize: 66, fontWeight: 900, fontFamily: FONT,
        padding: '0 90px', boxSizing: 'border-box', lineHeight: 1.2,
        opacity: fade(f, 44, 62),
      }}>{p.closingLine}</div>
      <div style={{
        position: 'absolute', top: 1280, width: '100%', display: 'flex',
        justifyContent: 'center',
      }}>
        <div style={{
          background: '#dc2626', color: 'white', borderRadius: 999,
          padding: '30px 84px', fontSize: 58, fontWeight: 900, fontFamily: FONT,
          transform: `scale(${pop(f, 66)})`,
          boxShadow: '0 26px 56px rgba(220,38,38,0.40)',
        }}>{p.ctaText}</div>
      </div>
    </AbsoluteFill>
  );
};

export const PillHeadline: React.FC<PillHeadlineProps> = (p) => (
  <AbsoluteFill>
    <Pastel />
    {p.audioUrl ? <Audio src={p.audioUrl} /> : null}
    <Sequence from={0} durationInFrames={210}><Hook p={p} /></Sequence>
    <Sequence from={210} durationInFrames={170}><Interlude p={p} /></Sequence>
    <Sequence from={380} durationInFrames={170}><Ending p={p} /></Sequence>
  </AbsoluteFill>
);

export const pillHeadlineDuration = 550;

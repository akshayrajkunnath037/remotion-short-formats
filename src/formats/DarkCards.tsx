import React from 'react';
import {
  AbsoluteFill, Audio, Img, Sequence, interpolate, useCurrentFrame,
} from 'remotion';
import {FONT, fade, pop} from '../lib/motion';
import type {Chapter, DarkCardsProps} from '../types';

/**
 * DarkCards — the chapter-card skeleton on a near-black canvas: giant number
 * square hook with a rotated stamp, fixed chapter headers, cards sliding up,
 * counters counting up, verdict stamp and a recap. Good for tech/list videos
 * where a light canvas feels too soft.
 */

const BG = '#101013';
const CARD = '#222228';

const Hook: React.FC<{p: DarkCardsProps}> = ({p}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      <div style={{
        position: 'absolute', top: 260, left: 80, fontFamily: FONT,
        color: p.accent, fontSize: 44, fontWeight: 900, letterSpacing: 7,
        opacity: fade(f, 0, 14),
      }}>{p.kicker}</div>
      <div style={{
        position: 'absolute', top: 380, left: 80, width: 300, height: 300,
        background: 'white', borderRadius: 48, display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        fontSize: 210, fontWeight: 900, color: '#101013', fontFamily: FONT,
        transform: `scale(${pop(f, 6)}) rotate(-3deg)`,
      }}>{p.chapters.length}</div>
      <div style={{
        position: 'absolute', top: 640, left: 300, fontFamily: FONT,
        transform: `rotate(-8deg) scale(${pop(f, 26)})`, opacity: fade(f, 26, 34),
      }}>
        <span style={{
          border: `9px solid ${p.accent}`, color: p.accent, fontSize: 62,
          fontWeight: 900, padding: '10px 40px', borderRadius: 20,
          background: 'rgba(0,0,0,0.5)',
        }}>WATCH THIS</span>
      </div>
      <div style={{position: 'absolute', top: 860, left: 80, fontFamily: FONT}}>
        {p.titleLines.map((line, i) => (
          <div key={line} style={{
            color: i === p.titleLines.length - 1 ? p.accent : 'white',
            fontSize: 124, fontWeight: 900, lineHeight: 1.06,
            transform: `translateX(${(1 - pop(f, 34 + i * 10)) * -520}px)`,
            opacity: fade(f, 34 + i * 10, 46 + i * 10),
          }}>{line}</div>
        ))}
      </div>
      <div style={{
        position: 'absolute', bottom: 220, left: 80, display: 'flex', gap: 18,
        fontFamily: FONT,
      }}>
        {p.chapters.map((c, i) => (
          <span key={c.name} style={{
            background: CARD, color: 'white', borderRadius: 999,
            padding: '14px 34px', fontSize: 42, fontWeight: 800,
            opacity: fade(f, 70 + i * 12, 84 + i * 12),
            transform: `scale(${pop(f, 70 + i * 12)})`,
          }}>{c.emoji} {c.name}</span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const ChapterScene: React.FC<{
  c: Chapter; index: number; total: number; duration: number;
}> = ({c, index, total, duration}) => {
  const f = useCurrentFrame();
  const count = Math.round(c.stat * fade(f, 46, 96));
  const rise = interpolate(fade(f, 4, 26), [0, 1], [240, 0]);
  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      <div style={{
        position: 'absolute', top: 130, left: 80, fontFamily: FONT,
        display: 'flex', alignItems: 'baseline', gap: 26,
        opacity: fade(f, 2, 16),
      }}>
        <span style={{color: c.accent, fontSize: 92, fontWeight: 900}}>
          0{index + 1}
        </span>
        <span style={{color: 'white', fontSize: 84, fontWeight: 900}}>{c.name}</span>
        <span style={{color: '#8b8b93', fontSize: 40, fontWeight: 700}}>
          / 0{total}
        </span>
      </div>
      <div style={{
        position: 'absolute', top: 330, left: 80, width: 920, borderRadius: 40,
        background: CARD, overflow: 'hidden',
        transform: `translateY(${rise}px)`, opacity: fade(f, 4, 24),
        boxShadow: '0 34px 80px rgba(0,0,0,0.5)',
      }}>
        <div style={{
          height: 620, display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: 320, overflow: 'hidden',
          background: `linear-gradient(150deg, ${c.accent}40, transparent)`,
        }}>
          {c.imageUrl ? (
            <Img src={c.imageUrl} style={{
              width: '100%', height: '100%', objectFit: 'cover',
              transform: `scale(${interpolate(f, [0, duration], [1.14, 1])})`,
            }} />
          ) : c.emoji}
        </div>
        <div style={{padding: '36px 44px 44px', fontFamily: FONT}}>
          <div>
            <span style={{color: c.accent, fontSize: 110, fontWeight: 900}}>{count}</span>
            <span style={{color: 'white', fontSize: 60, fontWeight: 900}}> {c.unit}</span>
          </div>
          <div style={{color: '#c9c9cf', fontSize: 52, fontWeight: 700, marginTop: 10}}>
            {c.line}
          </div>
        </div>
      </div>
      <div style={{
        position: 'absolute', bottom: 170, left: 80, fontFamily: FONT,
        transform: `rotate(-6deg) scale(${pop(f, 120)})`, opacity: fade(f, 120, 128),
      }}>
        <span style={{
          border: '9px solid #4ade80', color: '#4ade80', fontSize: 64,
          fontWeight: 900, padding: '12px 42px', borderRadius: 20,
          background: 'rgba(0,0,0,0.45)',
        }}>✓ WORTH IT</span>
      </div>
    </AbsoluteFill>
  );
};

const Ending: React.FC<{p: DarkCardsProps}> = ({p}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      <div style={{
        position: 'absolute', top: 320, width: '100%', textAlign: 'center',
        color: 'white', fontSize: 92, fontWeight: 900, fontFamily: FONT,
        padding: '0 90px', boxSizing: 'border-box', lineHeight: 1.15,
        opacity: fade(f, 4, 22),
      }}>{p.closingLine}</div>
      <div style={{
        position: 'absolute', top: 760, width: '100%', display: 'flex',
        flexDirection: 'column', alignItems: 'center', gap: 22, fontFamily: FONT,
      }}>
        {p.chapters.map((c, i) => (
          <div key={c.name} style={{
            background: CARD, color: 'white', borderRadius: 999,
            padding: '20px 52px', fontSize: 52, fontWeight: 800,
            opacity: fade(f, 26 + i * 14, 40 + i * 14),
            transform: `scale(${pop(f, 26 + i * 14)})`,
          }}>
            <span style={{color: '#4ade80'}}>✓</span> {c.emoji} {c.name}
          </div>
        ))}
      </div>
      <div style={{
        position: 'absolute', bottom: 260, width: '100%', display: 'flex',
        justifyContent: 'center',
      }}>
        <div style={{
          background: '#dc2626', color: 'white', borderRadius: 999,
          padding: '30px 84px', fontSize: 58, fontWeight: 900, fontFamily: FONT,
          transform: `scale(${pop(f, 84)})`,
        }}>{p.ctaText}</div>
      </div>
    </AbsoluteFill>
  );
};

export const DarkCards: React.FC<DarkCardsProps> = (p) => {
  const hook = 150;
  const chapterLen = 190;
  const ending = 170;
  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      {p.audioUrl ? <Audio src={p.audioUrl} /> : null}
      <Sequence from={0} durationInFrames={hook}><Hook p={p} /></Sequence>
      {p.chapters.map((c, i) => (
        <Sequence key={c.name} from={hook + i * chapterLen} durationInFrames={chapterLen}>
          <ChapterScene c={c} index={i} total={p.chapters.length} duration={chapterLen} />
        </Sequence>
      ))}
      <Sequence from={hook + p.chapters.length * chapterLen} durationInFrames={ending}>
        <Ending p={p} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const darkCardsDuration = (chapters: number) => 150 + chapters * 190 + 170;

import React from 'react';
import {
  AbsoluteFill, Audio, Img, Sequence, interpolate, useCurrentFrame,
} from 'remotion';
import {FONT, fade, pop} from '../lib/motion';
import type {Chapter, PremiumCardsProps} from '../types';

/**
 * PremiumCards — cream grid canvas with soft colour blobs, a pill-headline
 * hook, floating emoji chips, then one chapter card per item: browser-chrome
 * photo card, a number that counts up, a progress gauge and a benefit line.
 * Ends with a recap row, a rotated DONE stamp and a subscribe pill.
 */

const INK = '#171717';

const CreamGrid: React.FC = () => {
  const f = useCurrentFrame();
  const drift = Math.sin(f / 50) * 30;
  return (
    <AbsoluteFill style={{backgroundColor: '#f7f3ea'}}>
      <AbsoluteFill style={{
        backgroundImage:
          'linear-gradient(rgba(23,23,23,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(23,23,23,0.055) 1px, transparent 1px)',
        backgroundSize: '54px 54px',
      }} />
      <div style={{
        position: 'absolute', width: 760, height: 760, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(251,146,60,0.30), transparent 65%)',
        top: -260 + drift, right: -240,
      }} />
      <div style={{
        position: 'absolute', width: 820, height: 820, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(96,165,250,0.26), transparent 65%)',
        bottom: -340 - drift, left: -280,
      }} />
    </AbsoluteFill>
  );
};

const Card: React.FC<{style?: React.CSSProperties; children: React.ReactNode}> = ({
  style, children,
}) => (
  <div style={{
    background: 'white', borderRadius: 36,
    boxShadow: '0 34px 80px rgba(60,45,20,0.16), 0 6px 18px rgba(60,45,20,0.10)',
    border: '1px solid rgba(23,23,23,0.06)', ...style,
  }}>{children}</div>
);

const Pill: React.FC<{
  text: string; bg: string; color?: string; delay: number; size?: number;
}> = ({text, bg, color = 'white', delay, size = 64}) => {
  const f = useCurrentFrame();
  return (
    <span style={{
      display: 'inline-block', background: bg, color, borderRadius: 999,
      padding: '10px 36px', fontSize: size, fontWeight: 900, fontFamily: FONT,
      transform: `scale(${pop(f, delay)})`, opacity: fade(f, delay, delay + 8),
      margin: 7, boxShadow: '0 14px 30px rgba(60,45,20,0.18)',
    }}>{text}</span>
  );
};

const Hook: React.FC<{p: PremiumCardsProps}> = ({p}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{
        position: 'absolute', top: 220, width: '100%', textAlign: 'center',
        color: '#737373', fontSize: 44, fontWeight: 700, letterSpacing: 7,
        fontFamily: FONT, opacity: fade(f, 0, 14),
      }}>{p.kicker}</div>
      <div style={{
        position: 'absolute', top: 330, width: '100%', textAlign: 'center',
        lineHeight: 1.5, padding: '0 60px', boxSizing: 'border-box',
      }}>
        {p.pills.map((pill, i) => (
          <Pill key={pill.text} text={pill.text} bg={pill.bg} color={pill.color}
            delay={8 + i * 12} size={78} />
        ))}
      </div>
      <div style={{
        position: 'absolute', top: 980, width: '100%', textAlign: 'center',
        fontSize: 150, opacity: fade(f, 50, 70),
        transform: `translateY(${Math.sin(f / 22) * 14}px)`,
      }}>
        {p.chapters.map((c) => c.emoji).join('  ')}
      </div>
      <div style={{
        position: 'absolute', top: 1330, width: '100%', textAlign: 'center',
        color: INK, fontSize: 58, fontWeight: 900, fontFamily: FONT,
        opacity: fade(f, 80, 96),
      }}>{p.chapters.length} things, one short video</div>
    </AbsoluteFill>
  );
};

const ChapterScene: React.FC<{
  c: Chapter; index: number; total: number; duration: number;
}> = ({c, index, total, duration}) => {
  const f = useCurrentFrame();
  const flip = index % 2 === 1;
  const count = Math.round(c.stat * fade(f, 48, 100));
  const slide = interpolate(fade(f, 4, 26), [0, 1], [flip ? 700 : -700, 0]);
  return (
    <AbsoluteFill>
      <div style={{
        position: 'absolute', top: 140, left: 80, color: '#737373', fontSize: 40,
        fontWeight: 700, letterSpacing: 6, fontFamily: FONT,
      }}>● ITEM 0{index + 1} / 0{total}</div>
      <div style={{
        position: 'absolute', top: 210, left: 80, fontFamily: FONT,
        transform: `translateX(${slide * 0.4}px)`, opacity: fade(f, 4, 22),
      }}>
        <span style={{color: c.accent, fontSize: 130, fontWeight: 900}}>0{index + 1}</span>
        <span style={{color: INK, fontSize: 104, fontWeight: 900, marginLeft: 30}}>
          {c.name}
        </span>
      </div>
      <Card style={{
        position: 'absolute', top: 430, left: 80, width: 920, overflow: 'hidden',
        transform: `translateX(${slide}px) rotate(${flip ? 1 : -1}deg)`,
        opacity: fade(f, 4, 24),
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12, padding: '20px 30px',
          background: '#f7f3ea', fontFamily: FONT,
        }}>
          {['#f87171', '#facc15', '#4ade80'].map((col) => (
            <span key={col} style={{width: 22, height: 22, borderRadius: '50%', background: col}} />
          ))}
          <span style={{
            marginLeft: 18, background: 'white', borderRadius: 999,
            padding: '6px 28px', fontSize: 34, color: '#737373', fontWeight: 700,
          }}>{c.name.toLowerCase().replace(/\s+/g, '-')}</span>
        </div>
        <div style={{
          height: 560, overflow: 'hidden', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          background: `linear-gradient(150deg, ${c.accent}33, ${c.accent}11)`,
          fontSize: 300,
        }}>
          {c.imageUrl ? (
            <Img src={c.imageUrl} style={{
              width: '100%', height: '100%', objectFit: 'cover',
              transform: `scale(${interpolate(f, [0, duration], [1.16, 1])})`,
            }} />
          ) : c.emoji}
        </div>
      </Card>
      <div style={{
        position: 'absolute', top: 1210, width: '100%', textAlign: 'center', fontFamily: FONT,
      }}>
        <span style={{color: c.accent, fontSize: 128, fontWeight: 900}}>{count}</span>
        <span style={{color: INK, fontSize: 68, fontWeight: 900}}> {c.unit}</span>
      </div>
      <div style={{
        position: 'absolute', top: 1400, left: 190, width: 700, height: 28,
        borderRadius: 14, background: 'rgba(23,23,23,0.10)',
      }}>
        <div style={{
          width: 700 * fade(f, 48, 100), height: 28, borderRadius: 14, background: c.accent,
        }} />
      </div>
      <div style={{
        position: 'absolute', top: 1490, left: 110, width: 860, textAlign: 'center',
        color: '#404040', fontSize: 56, fontWeight: 700, fontFamily: FONT,
        opacity: fade(f, 92, 112),
      }}>{c.line}</div>
    </AbsoluteFill>
  );
};

const Ending: React.FC<{p: PremiumCardsProps}> = ({p}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{
        position: 'absolute', top: 300, left: 70, width: 940, display: 'flex', gap: 24,
      }}>
        {p.chapters.map((c, i) => (
          <Card key={c.name} style={{
            flex: 1, overflow: 'hidden',
            transform: `translateY(${(1 - fade(f, 10 + i * 12, 32 + i * 12)) * 160}px) rotate(${(i - 1) * 2}deg)`,
            opacity: fade(f, 10 + i * 12, 28 + i * 12),
          }}>
            <div style={{
              height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 150, background: `linear-gradient(150deg, ${c.accent}33, ${c.accent}11)`,
              overflow: 'hidden',
            }}>
              {c.imageUrl
                ? <Img src={c.imageUrl} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                : c.emoji}
            </div>
            <div style={{padding: '22px 0', textAlign: 'center', fontFamily: FONT}}>
              <div style={{fontSize: 46, fontWeight: 900, color: INK}}>{c.name}</div>
              <div style={{fontSize: 38, fontWeight: 900, color: c.accent}}>✓ added</div>
            </div>
          </Card>
        ))}
      </div>
      <div style={{
        position: 'absolute', top: 880, left: 190, width: 700, textAlign: 'center',
        color: '#16a34a', fontSize: 150, fontWeight: 900, fontFamily: FONT,
        border: '13px solid #16a34a', borderRadius: 30, padding: '6px 0',
        transform: `rotate(-7deg) scale(${pop(f, 44)})`, opacity: fade(f, 44, 52),
      }}>DONE ✓</div>
      <div style={{
        position: 'absolute', top: 1220, width: '100%', textAlign: 'center', color: INK,
        fontSize: 62, fontWeight: 900, fontFamily: FONT, opacity: fade(f, 66, 82),
        padding: '0 80px', boxSizing: 'border-box',
      }}>{p.closingLine}</div>
      <div style={{
        position: 'absolute', top: 1420, width: '100%', display: 'flex', justifyContent: 'center',
      }}>
        <div style={{
          background: '#dc2626', color: 'white', borderRadius: 999,
          padding: '30px 84px', fontSize: 58, fontWeight: 900, fontFamily: FONT,
          transform: `scale(${pop(f, 84)})`,
          boxShadow: '0 26px 56px rgba(220,38,38,0.40)',
        }}>{p.ctaText}</div>
      </div>
    </AbsoluteFill>
  );
};

export const PremiumCards: React.FC<PremiumCardsProps> = (p) => {
  const hook = 150;
  const chapterLen = 190;
  const ending = 170;
  return (
    <AbsoluteFill>
      <CreamGrid />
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

/** Total frames for the default 3-chapter layout (150 + 3×190 + 170). */
export const premiumCardsDuration = (chapters: number) => 150 + chapters * 190 + 170;

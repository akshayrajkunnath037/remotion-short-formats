import React from 'react';
import {
  AbsoluteFill, Audio, Img, Sequence, useCurrentFrame, useVideoConfig,
} from 'remotion';
import {FONT, fade, kenBurns, pop} from '../lib/motion';
import type {FullBleedPhotoProps} from '../types';

/**
 * FullBleedPhoto — a real photo fills the whole 1080x1920 frame with a slow
 * zoom, a dark bottom gradient, giant headline lines sliding in from the
 * left, a stat pill, stat rows that build up, a rotated stamp and a closing
 * question. Three scenes; narration carries the detail, on-screen text stays
 * minimal (no caption blocks).
 */

const Photo: React.FC<{src?: string; duration: number; accent: string}> = ({
  src, duration, accent,
}) => {
  const f = useCurrentFrame();
  if (!src) {
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 30% 20%, ${accent}55, transparent 60%), linear-gradient(160deg, #2b2135, #120d18 70%)`,
          transform: `scale(${kenBurns(f, duration, 1.12, 1)})`,
        }}
      />
    );
  }
  return (
    <Img
      src={src}
      style={{
        width: '100%', height: '100%', objectFit: 'cover',
        objectPosition: '50% 40%',
        transform: `scale(${kenBurns(f, duration)})`,
      }}
    />
  );
};

const Gradient: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        'linear-gradient(180deg, rgba(0,0,0,0.30) 0%, transparent 30%, transparent 42%, rgba(8,4,8,0.92) 84%)',
    }}
  />
);

const Hook: React.FC<{p: FullBleedPhotoProps; duration: number}> = ({p, duration}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#16101a'}}>
      <Photo src={p.imageUrl} duration={duration} accent={p.accent} />
      <Gradient />
      <div style={{position: 'absolute', left: 70, bottom: 330, fontFamily: FONT}}>
        {p.headlineLines.map((line, i) => {
          const s = pop(f, 4 + i * 9);
          const last = i === p.headlineLines.length - 1;
          return (
            <div
              key={line}
              style={{
                color: last ? p.accent : 'white', fontSize: 132, fontWeight: 900,
                lineHeight: 1.04, letterSpacing: -1,
                transform: `translateX(${(1 - s) * -560}px)`,
                opacity: fade(f, 4 + i * 9, 14 + i * 9),
                textShadow: '0 6px 30px rgba(0,0,0,0.7)',
              }}
            >
              {line}
            </div>
          );
        })}
        <div style={{marginTop: 34, transform: `scale(${pop(f, 78)})`, transformOrigin: 'left center'}}>
          <span style={{
            background: p.accent, color: 'white', fontSize: 60, fontWeight: 900,
            padding: '12px 38px', borderRadius: 16,
          }}>{p.statPill}</span>
        </div>
        <div style={{
          color: 'white', fontSize: 54, fontWeight: 700, marginTop: 34,
          opacity: fade(f, 118, 140),
        }}>{p.subline}</div>
      </div>
    </AbsoluteFill>
  );
};

const Benefits: React.FC<{p: FullBleedPhotoProps; duration: number}> = ({p, duration}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#111'}}>
      <Photo src={p.imageUrl2 ?? p.imageUrl} duration={duration} accent={p.accent} />
      <Gradient />
      <div style={{
        position: 'absolute', top: 110, left: 70, fontFamily: FONT,
        opacity: fade(f, 2, 18),
        transform: `translateY(${(1 - fade(f, 2, 20)) * -60}px)`,
      }}>
        <div style={{color: p.accent, fontSize: 46, fontWeight: 900, letterSpacing: 8}}>
          {p.sectionKicker}
        </div>
        <div style={{
          color: 'white', fontSize: 104, fontWeight: 900, lineHeight: 1.05,
          textShadow: '0 6px 30px rgba(0,0,0,0.8)', whiteSpace: 'pre-line',
        }}>{p.sectionTitle}</div>
      </div>
      <div style={{position: 'absolute', left: 70, bottom: 190, fontFamily: FONT}}>
        {p.rows.map((r, i) => {
          const at = 16 + i * 92;
          return (
            <div key={r.stat} style={{
              marginBottom: 44, opacity: fade(f, at, at + 16),
              transform: `translateX(${(1 - pop(f, at)) * -480}px)`,
            }}>
              <span style={{
                background: r.color, color: '#1c0a10', fontSize: 64, fontWeight: 900,
                padding: '10px 36px', borderRadius: 16,
              }}>{r.stat}</span>
              <div style={{color: 'white', fontSize: 52, fontWeight: 700, marginTop: 16}}>
                {r.line}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Closing: React.FC<{p: FullBleedPhotoProps; duration: number}> = ({p, duration}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#140c08'}}>
      <Photo src={p.imageUrl3 ?? p.imageUrl} duration={duration} accent={p.accent} />
      <Gradient />
      <div style={{position: 'absolute', top: 150, left: 70, fontFamily: FONT, opacity: fade(f, 2, 16)}}>
        <div style={{color: '#fcd34d', fontSize: 46, fontWeight: 900, letterSpacing: 8}}>
          {p.closingKicker}
        </div>
        <div style={{
          color: 'white', fontSize: 108, fontWeight: 900, lineHeight: 1.05,
          textShadow: '0 6px 30px rgba(0,0,0,0.85)', whiteSpace: 'pre-line',
        }}>{p.closingTitle}</div>
      </div>
      <div style={{
        position: 'absolute', left: 70, bottom: 820, fontFamily: FONT,
        transform: `rotate(-6deg) scale(${pop(f, 34)})`, opacity: fade(f, 34, 44),
      }}>
        <span style={{
          border: '10px solid #facc15', color: '#facc15', fontSize: 72, fontWeight: 900,
          padding: '14px 44px', borderRadius: 22, background: 'rgba(0,0,0,0.45)',
        }}>{p.stamp}</span>
      </div>
      <div style={{
        position: 'absolute', left: 70, bottom: 330, width: 940, fontFamily: FONT,
        opacity: fade(f, 92, 112),
      }}>
        <div style={{
          color: 'white', fontSize: 84, fontWeight: 900, lineHeight: 1.12,
          textShadow: '0 6px 30px rgba(0,0,0,0.9)', whiteSpace: 'pre-line',
        }}>{p.question}</div>
      </div>
      <div style={{
        position: 'absolute', bottom: 150, left: 70, fontFamily: FONT,
        transform: `scale(${pop(f, 150)})`, transformOrigin: 'left center',
      }}>
        <span style={{
          background: '#dc2626', color: 'white', borderRadius: 999,
          padding: '26px 72px', fontSize: 56, fontWeight: 900,
        }}>{p.ctaText}</span>
      </div>
    </AbsoluteFill>
  );
};

export const FullBleedPhoto: React.FC<FullBleedPhotoProps> = (p) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const hook = Math.round(durationInFrames * 0.31);
  const benefits = Math.round(durationInFrames * 0.41);
  const closing = durationInFrames - hook - benefits;
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {p.audioUrl ? <Audio src={p.audioUrl} /> : null}
      <Sequence from={0} durationInFrames={hook}>
        <Hook p={p} duration={hook} />
      </Sequence>
      <Sequence from={hook} durationInFrames={benefits}>
        <Benefits p={p} duration={benefits} />
      </Sequence>
      <Sequence from={hook + benefits} durationInFrames={closing}>
        <Closing p={p} duration={closing} />
      </Sequence>
      <div style={{
        position: 'absolute', top: 0, left: 0, height: 10,
        width: `${(frame / durationInFrames) * 100}%`, background: p.accent,
      }} />
    </AbsoluteFill>
  );
};

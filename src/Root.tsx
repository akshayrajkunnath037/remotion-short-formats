import React from 'react';
import {Composition} from 'remotion';
import {DarkCards, darkCardsDuration} from './formats/DarkCards';
import {FullBleedPhoto} from './formats/FullBleedPhoto';
import {PillHeadline, pillHeadlineDuration} from './formats/PillHeadline';
import {PremiumCards, premiumCardsDuration} from './formats/PremiumCards';
import {
  darkCardsExample, fullBleedExample, pillHeadlineExample, premiumCardsExample,
} from './examples';

const W = 1080;
const H = 1920;
const FPS = 30;

export const Root: React.FC = () => (
  <>
    <Composition
      id="FullBleedPhoto"
      component={FullBleedPhoto}
      durationInFrames={780}
      fps={FPS}
      width={W}
      height={H}
      defaultProps={fullBleedExample}
      calculateMetadata={({props}) => ({
        durationInFrames: props.durationInFrames ?? 780,
      })}
    />
    <Composition
      id="PremiumCards"
      component={PremiumCards}
      durationInFrames={premiumCardsDuration(3)}
      fps={FPS}
      width={W}
      height={H}
      defaultProps={premiumCardsExample}
      calculateMetadata={({props}) => ({
        durationInFrames:
          props.durationInFrames ?? premiumCardsDuration(props.chapters.length),
      })}
    />
    <Composition
      id="DarkCards"
      component={DarkCards}
      durationInFrames={darkCardsDuration(3)}
      fps={FPS}
      width={W}
      height={H}
      defaultProps={darkCardsExample}
      calculateMetadata={({props}) => ({
        durationInFrames:
          props.durationInFrames ?? darkCardsDuration(props.chapters.length),
      })}
    />
    <Composition
      id="PillHeadline"
      component={PillHeadline}
      durationInFrames={pillHeadlineDuration}
      fps={FPS}
      width={W}
      height={H}
      defaultProps={pillHeadlineExample}
      calculateMetadata={({props}) => ({
        durationInFrames: props.durationInFrames ?? pillHeadlineDuration,
      })}
    />
  </>
);

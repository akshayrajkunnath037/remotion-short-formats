import type {
  DarkCardsProps, FullBleedPhotoProps, PillHeadlineProps, PremiumCardsProps,
} from './types';

/** Example props used as composition defaults and in examples/*.json. */

export const fullBleedExample: FullBleedPhotoProps = {
  headlineLines: ['2 FIGS,', 'REGULAR', 'DIGESTION'],
  accent: '#fda4af',
  statPill: '2.9g fibre / 100g',
  subline: 'feeds your gut, keeps you fuller',
  sectionKicker: 'FRESH FIGS',
  sectionTitle: 'MORE THAN\nSWEET',
  rows: [
    {stat: '232mg potassium', line: 'supports healthy blood pressure', color: '#fda4af'},
    {stat: 'calcium for bones', line: 'a little in every fig', color: '#fcd34d'},
    {stat: 'only 74 calories', line: 'per 100g, sweet and soft', color: '#86efac'},
  ],
  closingKicker: 'BUT WAIT — DRIED',
  closingTitle: 'SUGAR\nCONCENTRATES',
  stamp: 'SMALL PORTIONS',
  question: 'Fresh or dried —\nwhich would you choose?',
  ctaText: '▶ Subscribe',
};

export const premiumCardsExample: PremiumCardsProps = {
  kicker: 'IMAGINE IF…',
  pills: [
    {text: '⚡ steady energy', bg: '#171717', color: '#fde047'},
    {text: 'all day', bg: 'white', color: '#171717'},
    {text: 'no crash', bg: '#f87171'},
  ],
  chapters: [
    {name: 'Eggs', stat: 6, unit: 'g protein', line: 'keeps you full for hours', accent: '#ea580c', emoji: '🥚'},
    {name: 'Bananas', stat: 92, unit: '% steady lift', line: 'potassium + natural sugars, no slump', accent: '#ca8a04', emoji: '🍌'},
    {name: 'Spinach', stat: 3, unit: 'mg iron', line: 'oxygen round your body — awake, not drained', accent: '#16a34a', emoji: '🥬'},
  ],
  closingLine: 'Steady all day. Which one first?',
  ctaText: '▶ Subscribe',
};

export const darkCardsExample: DarkCardsProps = {
  kicker: 'STOP EDITING BY HAND',
  titleLines: ['FREE TOOLS', 'THAT DO', 'THE WORK'],
  accent: '#a3e635',
  chapters: [
    {name: 'Scraper', stat: 100, unit: '% automated', line: 'pulls clean data from any page', accent: '#a3e635', emoji: '🕷️'},
    {name: 'Scheduler', stat: 24, unit: '/7 running', line: 'posts while you sleep', accent: '#60a5fa', emoji: '⏰'},
    {name: 'Renderer', stat: 60, unit: 'fps exports', line: 'code in, video out', accent: '#f472b6', emoji: '🎬'},
  ],
  closingLine: 'Which one would you try first?',
  ctaText: '▶ Subscribe',
};

export const pillHeadlineExample: PillHeadlineProps = {
  kicker: 'IMAGINE IF…',
  pills: [
    {text: 'your channel', bg: '#171717', color: '#fde047'},
    {text: 'runs itself', bg: 'white', color: '#171717'},
    {text: 'every day', bg: '#f87171'},
  ],
  checklist: ['Script written', 'Video rendered', 'Posted on time'],
  sectionTitle: 'THE TWIST',
  sectionLine: 'it is all just code — formats you reuse, props you swap',
  stamp: 'DONE ✓',
  closingLine: 'One format a day. Which would you pick?',
  ctaText: '▶ Subscribe',
};

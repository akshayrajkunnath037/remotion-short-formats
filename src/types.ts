/** Shared prop types for every format in the library. */

export interface StatRow {
  /** Big label, e.g. "2.9g fibre / 100g" */
  stat: string;
  /** Supporting line under the stat */
  line: string;
  /** Accent colour for this row (CSS colour) */
  color: string;
}

export interface Chapter {
  name: string;
  /** Number that counts up on screen */
  stat: number;
  /** Unit shown next to the number, e.g. "g protein" */
  unit: string;
  line: string;
  accent: string;
  emoji: string;
  /** Optional image URL (or a file in public/ referenced by name) */
  imageUrl?: string;
}

export interface FullBleedPhotoProps {
  [key: string]: unknown;
  /** Background photo URL. Omit to use a generated gradient. */
  imageUrl?: string;
  /** Second-scene photo URL. Defaults to imageUrl. */
  imageUrl2?: string;
  /** Third-scene photo URL. Defaults to imageUrl. */
  imageUrl3?: string;
  /** Hook headline, one entry per line (last line gets the accent colour) */
  headlineLines: string[];
  accent: string;
  statPill: string;
  subline: string;
  sectionKicker: string;
  sectionTitle: string;
  rows: StatRow[];
  closingKicker: string;
  closingTitle: string;
  stamp: string;
  question: string;
  ctaText: string;
  /** Optional narration audio URL or public/ file name */
  audioUrl?: string;
  /** Total length in frames at 30fps (default 780 = 26s) */
  durationInFrames?: number;
}

export interface PremiumCardsProps {
  [key: string]: unknown;
  kicker: string;
  /** Hook pills: [text, background, textColour] */
  pills: {text: string; bg: string; color?: string}[];
  chapters: Chapter[];
  closingLine: string;
  ctaText: string;
  audioUrl?: string;
  durationInFrames?: number;
}

export interface DarkCardsProps {
  [key: string]: unknown;
  kicker: string;
  titleLines: string[];
  accent: string;
  chapters: Chapter[];
  closingLine: string;
  ctaText: string;
  audioUrl?: string;
  durationInFrames?: number;
}

export interface PillHeadlineProps {
  [key: string]: unknown;
  kicker: string;
  pills: {text: string; bg: string; color?: string}[];
  /** Checklist items that pop in one by one */
  checklist: string[];
  sectionTitle: string;
  sectionLine: string;
  stamp: string;
  closingLine: string;
  ctaText: string;
  audioUrl?: string;
  durationInFrames?: number;
}

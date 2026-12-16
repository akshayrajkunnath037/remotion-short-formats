# remotion-short-formats

A library of **props-driven [Remotion](https://www.remotion.dev) compositions for vertical short-form video** (1080×1920, 30fps) — the kind of formats used for YouTube Shorts, Reels and TikTok list/explainer videos. No timeline editing: you supply text, stats and photos as props, and the format handles layout, motion and timing.

<!-- TODO: add a GIF/screenshot strip of the four formats here -->

## Why

Short-form channels live or die on format variety — posting the same layout every day kills retention. This library collects distinct, battle-tested format skeletons (hook → chapters → verdict/recap → CTA) behind a shared motion language: spring pop-ins, staggered entrances, counters that count up, rotated stamps, and minimal on-screen text (narration carries the detail; no caption blocks).

Each format is a single React component driven entirely by props, so one format can produce a hundred different videos, and adding a new format is one file plus one line in `src/Root.tsx`.

## Formats

| Composition | Look | Best for |
|---|---|---|
| `FullBleedPhoto` | Real photo fills the frame, slow zoom, dark gradient, giant headline sliding in, stat pill + stat rows, stamp, closing question, progress bar | Single-topic explainers, food/product features |
| `PremiumCards` | Cream grid canvas, pill-headline hook, browser-chrome chapter cards, counting stats, gauges, DONE stamp recap | "3 things that…" list videos |
| `DarkCards` | Near-black canvas, giant number-square hook, fixed chapter headers, cards sliding up, verdict stamps | Tech/tool list videos |
| `PillHeadline` | Pastel gradient, headline built word-by-word as coloured pills, checklist pops, dark interlude twist, DONE stamp | Playful creator-economy / "imagine if…" hooks |

## Quickstart

```bash
git clone https://github.com/akshayrajkunnath037/remotion-short-formats.git
cd remotion-short-formats
npm install
npm run studio        # open Remotion Studio and preview every format
```

Render a video with the built-in example props:

```bash
npx remotion render src/index.ts FullBleedPhoto out/full-bleed.mp4
```

Render with your own content — copy an example from `examples/`, edit the text/stats/photo URLs, then:

```bash
npx remotion render src/index.ts FullBleedPhoto out/my-video.mp4 --props=examples/full-bleed-photo.json
```

List compositions:

```bash
npm run compositions
```

## Using your own photos and audio

- `imageUrl` props accept any public image URL. For local files, drop them in `public/` and reference them with Remotion's `staticFile()` in your own wrapper, or serve them and pass the URL.
- Every format accepts an optional `audioUrl` for narration. The formats are timed for roughly 18–26 seconds of voiceover; adjust `durationInFrames` (FullBleedPhoto/PillHeadline) or the chapter count (PremiumCards/DarkCards scale automatically) to match your narration.
- Verify every photo by eye before publishing — wrong-subject stock photos are the number-one quality killer in this workflow.

## Project layout

```
src/
  index.ts            registerRoot entry point
  Root.tsx            composition registry (add new formats here)
  types.ts            shared prop types
  examples.ts         example props used as defaults
  lib/motion.ts       shared spring/fade/zoom helpers
  formats/
    FullBleedPhoto.tsx
    PremiumCards.tsx
    DarkCards.tsx
    PillHeadline.tsx
examples/             sample props JSON per format
```

## Adding a format

See [CONTRIBUTING.md](CONTRIBUTING.md). Short version: one component in `src/formats/`, prop types in `src/types.ts`, example props in `src/examples.ts` + `examples/`, one `<Composition>` in `src/Root.tsx`. New formats should look genuinely different from the existing ones — different background, layout and opening animation, not just a recolour.

## Roadmap / ideas

- Myth-bust format (giant number + mock UI card + copycat grid)
- Category catalogue format (full grid hook, per-category chapters)
- Comparison format (toggle switches, wrong-way vs right-way)
- Caption-safe variants and 1:1 / 16:9 adaptations
- More example prop sets (fitness, finance, tech tips)

## Licence

MIT — see [LICENSE](LICENSE). Built with [Remotion](https://www.remotion.dev); note Remotion has its own licence terms for commercial use.

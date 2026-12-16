# Contributing

Thanks for helping grow the format library. The goal is a set of genuinely
different short-form video formats that anyone can drive with props.

## Adding a new format

1. Create `src/formats/YourFormat.tsx` — a single React component, 1080×1920,
   30fps, driven entirely by props (no hard-coded channel names, topics or
   branding).
2. Add its prop types to `src/types.ts`.
3. Add example props to `src/examples.ts` and a matching JSON file in
   `examples/`.
4. Register one `<Composition>` in `src/Root.tsx`. If the duration depends on
   props (e.g. chapter count), use `calculateMetadata` like the existing
   formats do.
5. Reuse the shared motion helpers in `src/lib/motion.ts` (`pop`, `fade`,
   `kenBurns`) so formats feel like a family: spring pop-ins, 0.15–0.25s
   staggers, counters, rotated stamps, nothing fully static.
6. Verify before opening a PR:
   - `npm run typecheck`
   - `npm run compositions` lists your format
   - Render it once: `npx remotion render src/index.ts YourFormat out/test.mp4`
     and eyeball a few frames.

## Format design rules

- **Different means different.** A new format needs a different background,
  layout and opening animation from the existing ones — a recolour of an
  existing format doesn't count.
- **Hook in the first 2 seconds.** The payoff or the question lands
  immediately; no scene-setting.
- **Minimal on-screen text.** Narration carries detail. No caption blocks.
- **Props, not constants.** Text, stats, colours, photos and CTA all come
  from props with sensible example defaults.
- **No external assets required.** Formats must render with zero photos/audio
  (gradient/emoji fallbacks) so contributors can preview instantly.

## Good first issues

- Add a myth-bust format (giant number + mock UI card)
- Add a category-catalogue format (grid hook, per-category chapters)
- Add example prop sets for new niches (fitness, finance, tech)
- Screenshot/GIF strip for the README
- 1:1 and 16:9 variants of an existing format
- Accessibility pass: minimum font sizes, contrast checks

## Pull requests

Keep PRs focused (one format or one fix), describe what the format looks like
and what it's for, and include a rendered frame or short clip if you can.

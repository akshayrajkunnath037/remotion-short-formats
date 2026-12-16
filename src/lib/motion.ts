import {interpolate, spring} from 'remotion';

export const FPS = 30;
export const FONT = 'DejaVu Sans, Arial, sans-serif';

/** Springy pop-in. `delay` is the frame the element starts appearing. */
export const pop = (frame: number, delay: number) =>
  spring({
    frame: frame - delay,
    fps: FPS,
    config: {damping: 14, stiffness: 170, mass: 0.7},
  });

/** Clamped 0→1 fade between frames `a` and `b`. */
export const fade = (frame: number, a: number, b: number) =>
  interpolate(frame, [a, b], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

/** Slow Ken-Burns zoom for full-bleed photos. */
export const kenBurns = (frame: number, duration: number, from = 1.2, to = 1.04) =>
  interpolate(frame, [0, duration], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

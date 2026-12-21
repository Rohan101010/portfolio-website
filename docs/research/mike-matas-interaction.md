# How mikematas.com handles mouse, trackpad and touch

Researched 2026-12-21 from the live site (1440×900 and 375×812) and its shipped Next.js bundles
(`_next/static/chunks/pages/index-*.js`, `_app-*.js`). It answers why his Timeline feels smoother than ours,
and why a two-finger sideways swipe on ours makes Safari go back a page.

None of this is in `src/components/prototype/design-md/mike-matas.DESIGN.md`. That file only covers the static look:
colour, type and spacing. Tailwind v4 has no part in it either. All of it is JavaScript physics: React with react-spring.

## 1. The page never scrolls natively

- `html` and `body` are both `overscroll-behavior: none` and `touch-action: manipulation`. `html` is also `overflow: hidden`.
- Every `wheel` event over the Timeline is `preventDefault()`ed and fed to his own scroll model. Nothing ever reaches
  the browser, so Safari's two-finger back/forward swipe and the rubber-band bounce never fire.
- **Ours:** `.scroller` is a native `overflow-x: auto` box, and we only intercept wheel events that are mostly
  vertical. A sideways swipe at the left edge passes through to Safari, which treats it as "Back".

## 2. Trackpad input is filtered, so there are no accidental triggers

- For each axis he keeps the last deltas and smooths them with a Kalman filter (R 0.01, Q 0.5). A reversal in sign or
  a decaying tail is recognised as macOS momentum, not a new gesture.
- After a gesture ends, the wheel is ignored for 250 ms. Re-arming needs a fresh, non-momentum event. This stops
  the coasting tail of one flick from opening, closing or paging something else.
- The wheel is mapped `x × 0.8, y × 0.4`, and a direction lock (5 px to enable, 10 px to lock) keeps a mostly
  sideways swipe sideways.
- Inside a project, an accumulated 200 px of wheel pages left or right once, then resets.

## 3. Drag with the mouse, fling with momentum

- Mousedown and drag (or touch and drag) moves the Timeline 1:1. On release it keeps the velocity and decays by
  0.96 per 60 fps frame (`timelineDragFriction`).
- Past either end it rubber-bands: it moves less and less the further you pull, then springs back
  (tension 550, friction 50).

## 4. A custom cursor

- `cursor: none` hides the system arrow. A 50 px grey dot follows the mouse. It shrinks to 0.5 over nothing and
  0.9 while pressed, with its own springs (tension 151 / friction 19.6, and 130 / 8.2).
- It fades out within 10 px of the window edge and on `blur`/`mouseleave`. The springs give it a little lag and
  overshoot, which is the "everything moves with the mouse" feel.

## 5. Springs, not fixed-length animations

- Every motion is a react-spring spring with tension and friction, so it can be grabbed and redirected mid-flight:
  - general: 300 / 35
  - the header date: 400 / 30
  - paging inside a project: 450 / 50 (800 / 80 on phones)
- Neighbouring images are chained springs (1500 / 60, decay 0.1 per step away). Paging makes the next images follow
  with a slight lag, like beads on a string.
- When a project opens, the header scales to 0.9925 on desktop (0.945 on phones), and the background scales to 0.93
  with a 15 px blur. It reads as depth, not a cut.
- **Ours:** the zoom is a fixed 1250 ms Web Animations FLIP with a cubic-bezier. It can't be interrupted, and a second
  click or swipe during it is dropped.

## 6. Hero sizes follow one real-world scale

Every image is drawn at the same scale, so objects keep their real relative sizes. Small things are shrunk with a
per-image height offset, and the gap after each image is its own multiple of `5em` (`2em` on phones).

| Project | Object | Height (of the full 1500) | Gap after |
|---|---|---|---|
| Lobe | MacBook | 100% | 1.2 |
| Instant Articles | iPhone | 73% | 0.55 |
| Paper | iPhone | 63% | 1.4 |
| Nest | thermostat | 53% | 1.6 |
| iPad apps | iPad | 50% (750 tall) | 0.55 within the group, 1.6 after it |
| iPhone 2007 apps | iPhone | 70% | 0.55 within the group, 1.6 after it |

The gaps work like this: about 0.55 between items in the same group, and 1.2–1.6 between groups. The rhythm itself
groups the work. The shine effect in his code is switched off (`shine.enabled: false`).

**Ours:** every hero is the same height (`--mh`) with a fixed 135 px gap, so a wide banner (Bubbles) and a
small laptop shot (Blowfish) end up with the same weight.

## What to bring over (vanilla TypeScript, no React needed)

1. Stop native scrolling:
   - put `overscroll-behavior: none` on `html`, `body` and `.scroller`;
   - `preventDefault` every wheel event over the Timeline;
   - drive `scrollLeft` (or a transform) from our own position and velocity.
   This fixes the Safari back-swipe.
2. Momentum filter and a 250 ms lockout after each gesture.
3. Mouse drag with 0.96 friction, and rubber-band ends with a spring.
4. Replace the fixed 1250 ms FLIP with a spring (about 300 / 35) that can be interrupted.
5. A per-Entry `scale` (0–1) and `gap` multiplier in `src/timeline.ts`. For example, Blowfish about 0.7 and the Nudge
   clip shot about 0.85, with a tighter gap within groups.
6. Optional: the custom cursor dot and the slight header scale or blur on open.

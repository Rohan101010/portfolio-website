# Motion, gestures and the Timeline: how to build here

Read this before building or changing anything visual on the site. It records Rohan's taste and every design decision
made so far, so he never has to explain them twice. When he corrects something, add the correction here.

Words like Timeline, Entry, Detail view, Case Study and Motivation mean what `GLOSSARY.md` says. The reasoning behind
the Timeline home page is in `docs/adr/0002-timeline-home.md`; measurements of Mike Matas's site are in
`docs/research/mike-matas-interaction.md`.

## 1. Where the real site is

- The live site is **rohano.me**, a static Astro site on Cloudflare Workers.
- **Deploys happen only on a push to `main`** (`.github/workflows/deploy.yml`). Merging a PR into `main` deploys it.
- The home page is **`src/components/Timeline.astro`** (markup, styles and all the gesture code), fed by
  **`src/timeline.ts`** (every Entry's words, media, `scale` and `gap`). Case Study pages are `src/pages/work/[id].astro`.
- **Not the real site:** `src/components/prototype/*` and the `prototype/home-redesign` branch. Those were the six
  design prototypes; variant E won and became the Timeline. Never build new work there. An agent once built a whole
  feature in `VariantE.astro` by mistake: check which file the live page actually renders before you start.
- Two checkouts may exist: `portfolio-website` (has been on `prototype/home-redesign`) and `portfolio-website-home`
  (the Timeline work). Check `git worktree list` and the branch before you edit.

## 2. Taste

- **A calm, minimal, quiet base; personality comes from motion, never from colour.** White field, black type, grey
  secondary text (`--ash`, `--muted`). No bright palettes, chunky shapes, mascots, gradients or loud UI.
- Rohan likes Duolingo's expressive motion and character, but explicitly **not** its colours or loudness. Shortlisted
  references for calm style: teenage engineering, Figure 03, Dyson.
- **The interaction reference is mikematas.com.** "Make it like Mike's" means: measure what his site actually does,
  frame by frame, and match it (see section 9). Don't guess at it from memory.
- Type: Inter, thin (100) for the field, 400 for names and body text. Words on the Timeline stay high level: the
  images and Case Studies do the talking.
- Every hero is frameless: no borders, shadows, rounded corners or feathered edges.

## 3. Motion rules

1. **Springs, not fixed-length animations.** Anything that moves in response to the visitor is a spring
   (mass 1, tension/friction, integrated in 1 ms slices: `springStep` in `Timeline.astro`). Reuse these values:

   | Motion | Tension / friction |
   |---|---|
   | The zoom (open/close, the general spring) | 300 / 35, no bounce |
   | Overscroll spring-back at either end | 550 / 50 |
   | Cursor dot size | 151 / 19.6 |
   | Paging between projects (Mike's value) | 450 / 50 (800 / 80 on phones) |

   Paging currently uses Web Animations at 480 ms with `cubic-bezier(.2, .9, .25, 1)` as a stand-in for 450/50.
   Small UI fades (the date swap, nav colour, the Detail text fading in) may use short CSS transitions.
   So does the page's arrival: everything fades in together over 0.6 s, after 250 ms (off under reduced motion).
2. **Everything can be interrupted.** A click, Esc or a drag mid-flight turns the motion around with its momentum;
   nothing ever waits for an animation to finish, and no input is dropped during one.
3. **Gestures follow the finger.** While dragging, the thing under the pointer stays under the pointer. On release,
   the spring takes over from exactly where the drag left it, with the drag's speed, so there is no jump.
4. **Momentum:** a mouse drag on the Timeline moves it 1:1, then glides on with the release speed (from the last
   ~80 ms), slowing by **0.96 per 60 fps frame**. A hard fling is clamped so it still lands.
5. **Ends stretch, they don't stop dead:** the iOS rubber-band curve past either end, then the 550/50 spring back.
6. **Depth on zoom, not a cut:** as a picture flies, the whole Timeline rides on it (grows, spreads and fades with
   it); the header barely shrinks (`scale(.9925)`) and fades in step.
7. **Never draw a frame in the wrong place.** Set a flying copy's starting transform before the first paint
   (the first-frame flash bug).
8. **Reduced motion:** with `prefers-reduced-motion`, there are no flights, glides or swells, and animated clips swap
   to stills (`Clip.astro`).

## 4. Gestures: what each one does

### On the Timeline

- **Wheel:** the page owns every wheel event. A sideways swipe never reaches the browser (no Safari Back/Forward);
  a notched mouse wheel is eased so it glides. A gesture's axis is decided by its first events and kept until a
  140 ms gap.
- **Mac down-swipe** on a picture pulls it open: it swells (up to 4%) as you pull and opens past 110 px.
- **Mouse drag sideways:** scrolls with momentum (above). Touch scrolling stays native.
- **Mouse drag up on a picture:** scrubs the zoom ("Mike's rails"). The grabbed point stays under the pointer while
  the picture grows; the full zoom takes a pull of about 60% of the window height. Let go past halfway, or with an
  upward flick, and it opens; otherwise it settles home. Pushed down past rest, it all shrinks a little.
  (A drag decides its axis in its first 6 px; an exact 45° diagonal counts as sideways.)
- **Click anywhere on the Timeline** (not just on a picture) opens the nearest Entry.
- After a zoom opens or closes, the wheel is ignored until the trackpad's coasting dies away (a 140 ms gap), so the
  tail of one gesture never triggers something else.

### In a Detail view

- **Click or tap anywhere goes back**: empty space, the text, the pictures. Links, buttons, inputs, video and a text
  selection in progress are left alone. A click mid-flight turns the zoom around.
- **Esc** goes back. **The Back arrow** stays for discoverability.
- **Drag the hero down** (mouse, at the top of the Detail view) to send it home, scrubbed like opening.
- **Paging between projects without leaving the zoom:** ArrowLeft/ArrowRight, a sideways swipe (90 px of wheel), or
  scrolling on past the end (or back past the top) in a fresh gesture (160 px). On touch, a sideways flick over 60 px.
  At either end a small nudge says there's nothing further.
- **Closing lands on the paged-to project:** while paging, the Timeline behind is scrolled so the new Entry is in the
  middle and the date updates, so the picture flies home to where you are.
- A drag that ends on something is never also a click on it (a capture-phase handler swallows that click).

### The cursor (mouse and trackpad only)

- The system arrow is hidden; a grey dot follows the pointer. Size 0.5 over nothing, 0.8 over a whole field that
  does something (the Timeline opens; a Detail view closes), 1 over links and buttons, ×0.9 while pressed.
- It fades out within 10 px of the window edge and when the window loses focus.

### Focus and keyboard

- Opening a project focuses its Back button; closing returns focus to the Entry it came from. The focus ring shows
  only when the visitor used the keyboard, never after a click or tap.
- Every Entry opens with Enter or Space.

## 5. Sizing and images

- **Every hero sits on one shared baseline**, bottom-aligned. There are no titles under heroes on phones.
- **Height = base height × `scale`.** The base (`--mh`) is what fits under the name block (`fit()` in
  `Timeline.astro`; about 333 px at 1280×800). `scale` in `src/timeline.ts` sets **how prominent a project is**, chosen
  by Rohan. It is *not* real-world size: most heroes are scenes, not single objects. Current values: Bubbles 1
  (the flagship, the largest), Nudge 0.9, Solar 0.85, BRL 0.8, Dynisma 0.75, Blowfish 0.7.
- **Every picture must zoom in, by at least about 1.4×, when it opens.** So a wide hero is capped at 40% of the screen
  wide on the Timeline (64% on phones), and a Detail hero is at most 58% of the window tall and as wide as its column.
  A very wide image therefore shows smaller than its `scale` says. That is what happened to Bubbles.
- **Cropping:** a tight crop around the subject lets a wide image reach its full `scale` height. Bubbles uses
  `bubble-crop.webp` (the robot, without the wordmark). **Rohan preferred Nudge's full original photo** (cyclist,
  product render and title) over a crop, so it stays as it is. Never crop a hero without asking; show him first.
- **Keep originals.** Save crops as new files; the originals are used elsewhere (`bubble.webp` is the share image in
  `Head.astro`; `nudge.webp` is the Nudge Case Study's image).
- The gap after an Entry is a multiple of the base gap (`gap`): tight within a group of related work, wide between.
- Images are WebP, hosted in `public/images/`. Give `w` and `h` (pixel size) so the aspect ratio is right before load.
- **Set a Timeline hero's width as well as its height** (`--h` × `--r`). With height and `aspect-ratio` alone, iPhone
  Safari showed Bubbles as a wide, blank strip while Chromium looked right. Check layout changes in Safari too.

## 6. Phones

- The Timeline stays horizontal; the nav stacks under the name, and the block is centred on the screen.
- A tap opens; sideways is native scrolling (no custom drag on touch).
- **A Detail view reads top to bottom: hero first, then the text, then the supporting images**, so the zoom lands
  on screen. It is a flex column with `flex-shrink: 0`, not a grid: the hero clips (`overflow: hidden`), and that
  lets a grid row collapse to 0 px under it.
- Tapping anywhere in a Detail view goes back, as on desktop.

## 7. Adding a new Entry (project or experience)

1. Add it to `src/timeline.ts`, newest first. Fill `date`, `title`, `lines`, `motivation` (one light line; the
   flagship gets a paragraph), `role`, `skills`, `stack` (languages and platforms first, then main frameworks, then
   tools), `media` (the first is the hero) and `link` if there's a Case Study. Dates, roles and stacks come from the
   Résumé.
2. Ask Rohan how prominent it should be (`scale`) and whether it groups with its neighbours (`gap`).
3. Check the hero: if it's very wide, it will be width-capped and show small. Propose a crop and show it before
   using it.
4. Optional: `hover` names a real clip that crossfades over the hero on the Timeline while a mouse is over it,
   always from its first frame (Bubbles uses `wave-happy.webp`). It's mouse only and off under reduced motion; the
   still stays the first impression. Use real footage, never generated video: a Veo try gave Bubbles a face. Tune
   the clip's framing with `object-position` on `.m .peek`.
5. Verify it (section 9): its Timeline size, that it zooms in by about 1.4× or more, paging to and from it, and the
   phone layout.

## 8. Building anything new

- Reuse what exists: `springStep`, the flight (`startFlight`), `page()`, the cursor. Don't add a motion library or
  a second way of animating the same kind of thing.
- New controls inside a Detail view must be a real `a` or `button` (or be added to the exclusion list in the
  click-to-close handler), otherwise clicking them will close the project.
- Anything that responds to a drag follows the motion rules in section 3.
- Not yet built (from the Mike audit; ask before building): his lens cursor (`backdrop-filter: invert(.3)
  blur(10px)`), a frosted About overlay (the Timeline blurs 15 px behind it), inline video with only pause and
  fullscreen, and his wheel smoothing (Kalman filter, 250 ms re-arm).

## 9. Workflow and guardrails

- **Ask before committing, pushing, opening a PR or merging.** Rohan approves each one. Pushing or merging to `main`
  deploys to the live site.
- Split unrelated changes into separate commits so either can be reverted. Write PR bodies with the `pr` skill.
- **Verify in the browser before saying it works**, with numbers, at **1280×800** and **375×812**; reset the viewport
  afterwards. `npm run build` must pass.
- **Measuring Mike's site:** drive it with scripted pointer events and sample positions every animation frame. His
  phone build only responds to real touch events, so synthesize Touch and Pointer events there. Keep the browser pane
  visible while timing anything: a hidden pane throttles animation frames and the numbers come out wrong.
- Report honestly: say what was measured, what was only read in the code, and what wasn't checked.

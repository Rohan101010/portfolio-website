# A sideways Timeline home page, after mikematas.com

The home page is one white screen that scrolls sideways through every piece of work, newest first: one frameless hero image each, on a shared baseline, with the name and the current date top left. Clicking an Entry zooms its image into a Detail view (motivation, team role, key skills, tech stack, and a link to the Case Study where there is one). The Spec-sheet design is retired, and Case Study pages take on the same quiet type. The images and Case Studies do the talking, so the words on the Timeline stay high level.

Chosen from six prototypes on the `prototype/home-redesign` branch (variant E). Rohan's brief was a calm, minimal base with personality from motion rather than colour; the slow cinematic zoom gives that.

## Considered Options

- **Spec-sheet grid (the first site)**: clear, but bordered and dense; it read as a document rather than a showcase.
- **Duolingo, Figure 03 and 1X NEO styles, and three in-house layouts (prototype variants A–D, F)**: louder colour or heavier type than the brief wanted.

## Consequences

- The Timeline's words live in `src/timeline.ts`, not the content collections: they describe Entries (including Experience) at a different, higher level than the Case Study pages.
- The page needs JavaScript for the Detail views. Without it, the Timeline still shows every image and title.

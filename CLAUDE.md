## Building the site

Before building or changing anything visual (layout, images, motion, gestures, a new Entry or page), read `docs/agents/motion-and-timeline.md`. It holds Rohan's taste, every design decision so far, where the real site lives, and the guardrails: ask before committing, pushing or merging; merging to `main` deploys rohano.me.

## Agent skills

### Issue tracker

Issues live as local markdown files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default triage roles, each label string matching its role name, recorded as a `Status:` line in each issue file. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` plus `docs/adr/` at the repo root. See `docs/agents/domain.md`.

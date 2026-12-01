# Astro static site with Markdown content collections

The portfolio is built with Astro (plus Tailwind) as a fully static site, and all Case Studies and Projects are Markdown files in the repo. The site is content-first and owned by someone who does not want front-end work to be the project. Astro reads Markdown natively, ships almost no JavaScript, and optimises images, which matters for a media-heavy robotics portfolio viewed on recruiters' phones.

## Considered Options

- **Next.js**: an app framework, more runtime and configuration than a content site needs.
- **Hugo**: fast, but Go templates make restyling awkward.
- **Hosted builders (Framer, Squarespace)**: no code, but the content would live outside the repo and the plan costs money every month.
- **Headless CMS**: rejected in favour of Markdown in git, which is free, version-controlled and easy for an agent to edit.

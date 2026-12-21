import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Work shown in the Projects section. A Case Study has its own page (the Markdown body);
// a Project is a card only, linking out (or nowhere). See GLOSSARY.md.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['case-study', 'project']),
    summary: z.string(),
    context: z.string(),
    team: z.string(),
    year: z.number(),
    image: z.string(),
    imageAlt: z.string(),
    order: z.number(),
    // Projects only: where "See more" goes. Omit for a card with no link.
    href: z.url().optional(),
    // Case Studies only
    hero: z.string().optional(), // first media on the Case Study page; defaults to `image`
    heroAlt: z.string().optional(),
    role: z.string().optional(),
    tools: z.string().optional(),
    video: z.string().optional(), // YouTube video id
    docs: z.url().optional(),
    // Rohan's Personal takeaway: one line pulled out for the Timeline, and the full text that closes the page.
    takeaway: z.object({ quote: z.string(), text: z.array(z.string()).min(1) }).optional(),
  }),
});

// Professional work, shown in the Experience section. See GLOSSARY.md.
const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    org: z.string(),
    role: z.string(),
    dates: z.string().optional(),
    summary: z.string(),
    figures: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = { projects, experience };

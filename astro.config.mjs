// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://rohano.me',
  // Beep It! was renamed Nudge.
  redirects: { '/work/beep-it': '/work/nudge' },
  vite: { plugins: [tailwindcss()] },
});

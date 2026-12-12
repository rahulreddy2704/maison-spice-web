// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Static output: Vercel serves dist/ directly, no adapter needed.
export default defineConfig({
  site: 'https://maison-spice.vercel.app', // keep equal to siteUrl in src/data/site.ts
  output: 'static',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});

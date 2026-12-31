import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

// The official site is the Vercel deployment. Override for another host with
//   SITE_URL=https://example.org SITE_BASE=/ npm run build
const site = process.env.SITE_URL ?? 'https://ubwenge-lab.vercel.app';
const base = process.env.SITE_BASE ?? '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  integrations: [react(), sitemap({ filter: (p) => !p.includes('/404') })],
  build: { inlineStylesheets: 'always' },
});

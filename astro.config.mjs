import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

// GitHub Pages project site by default. For a custom domain / Vercel preview, build with
//   SITE_URL=https://example.org SITE_BASE=/ npm run build
const site = process.env.SITE_URL ?? 'https://ubwenge-lab.github.io';
const base = process.env.SITE_BASE ?? '/ubwenge_lab';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  integrations: [react(), sitemap()],
  // Old URLs keep working (the v2 site had /e-vuze/, /about/, /contact/; these are likely aliases).
  redirects: {
    '/team/': '/about/',
    '/product/': '/e-vuze/',
    '/how/': '/how-it-works/',
    '/trust/': '/status/',
  },
  build: { inlineStylesheets: 'auto' },
});

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Canonical host is the Vercel site. For another host or a sub-path build with
//   SITE_URL=https://example.org SITE_BASE=/sub npm run build
const site = process.env.SITE_URL ?? 'https://ubwenge-lab.vercel.app';
const base = process.env.SITE_BASE ?? '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Old and likely URLs keep working.
  redirects: {
    '/products/': '/e-vuze/',
    '/product/': '/e-vuze/',
    '/how/': '/how-it-works/',
    '/status/': '/progress/',
    '/trust/': '/progress/',
    '/roadmap/': '/progress/',
  },
  build: { inlineStylesheets: 'auto' },
});

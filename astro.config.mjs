import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project site by default. For a custom domain, build with
//   SITE_URL=https://example.org SITE_BASE=/ npm run build
// (see README: "Custom domain").
const site = process.env.SITE_URL ?? 'https://ubwenge-lab.github.io';
const base = process.env.SITE_BASE ?? '/ubwenge_lab';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
});

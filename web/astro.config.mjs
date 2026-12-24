// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL wird beim Build gesetzt (Dockerfile / .env). Fallback für lokal.
const site = process.env.SITE_URL || 'https://max-starp.de';
const allowIndexing = process.env.ALLOW_INDEXING === 'true';

export default defineConfig({
  site,
  trailingSlash: 'never',
  devToolbar: { enabled: false },
  build: { format: 'file' },
  integrations: allowIndexing ? [sitemap()] : [],
  // Skripte nie inline: die CSP erlaubt nur script-src 'self'.
  vite: { build: { assetsInlineLimit: 0 } },
});

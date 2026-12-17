import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { isStaging, siteUrl } from './src/data/site-environment.mjs';

export default defineConfig({
  site: siteUrl,
  trailingSlash: 'always',
  integrations: isStaging ? [] : [sitemap()],
});

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://kproductions.net',
  trailingSlash: 'always',
  redirects: { '/posters': '/#posters' },
  integrations: [sitemap()],
});

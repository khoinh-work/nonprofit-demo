import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project site: https://khoinh-work.github.io/nonprofit-demo/
// To deploy somewhere else, change `site` and `base` here — nothing else hard-codes them.
export default defineConfig({
  site: 'https://khoinh-work.github.io',
  base: '/nonprofit-demo',
  trailingSlash: 'always',
  integrations: [sitemap()],
});

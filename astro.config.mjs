import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://liveinaustria.com',
  build: {
    format: 'file'
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404') && !page.endsWith('/404.html'),
      serialize(item) {
        const clean = item.url.replace(/\/$/, '');
        if (clean === 'https://liveinaustria.com') {
          item.url = 'https://liveinaustria.com/';
        } else if (!clean.endsWith('.html')) {
          item.url = `${clean}.html`;
        }
        return item;
      }
    })
  ]
});

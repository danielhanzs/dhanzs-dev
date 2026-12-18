import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://dhanzs.dev',
  // Ctrl Space was called Orbit up to 2.4: its old pages lead to the new.
  redirects: {
    '/orbit': '/ctrl-space',
    '/hu/orbit': '/hu/ctrl-space',
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'hu'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      // Built on a change, so the build's day is the pages' last change.
      lastmod: new Date(),
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en-US',
          hu: 'hu-HU',
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

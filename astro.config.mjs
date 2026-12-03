// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// SITE_URL / BASE_PATH permiten cambiar de repo (o a dominio propio) sin tocar código.
// - Repo "portfolio-fr"        -> base "/portfolio-fr"
// - Repo "Franm99.github.io"   -> base "/"
const site = process.env.SITE_URL ?? 'https://franm99.github.io';
const base = process.env.BASE_PATH ?? '/portfolio-fr';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'es', locales: { es: 'es-ES', en: 'en-US' } },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

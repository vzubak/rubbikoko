// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // TODO: set the real domain before deploying (used for canonical + hreflang URLs)
  site: 'https://olive-wood-rovinj.pages.dev',
  output: 'static',
  i18n: {
    defaultLocale: 'hr',
    locales: ['hr', 'en', 'de'],
    routing: { prefixDefaultLocale: false },
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Fraunces',
      cssVariable: '--font-fraunces',
      weights: ['400', '600'],
      styles: ['normal', 'italic'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Work Sans',
      cssVariable: '--font-worksans',
      weights: ['400', '500', '600'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
  vite: { plugins: [tailwindcss()] },
});

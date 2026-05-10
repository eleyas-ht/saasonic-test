import { defineConfig, fontProviders } from 'astro/config';
// Onest removed — DM Sans is now used for both body and headings
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Set PUBLIC_SITE_URL in your .env file (e.g. PUBLIC_SITE_URL=https://your-domain.com)
// This value is used for canonical URLs, Open Graph tags, and sitemap generation.
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL ?? 'https://your-domain.com',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    cacheDir: '.cache/vite-run-2',
    plugins: [tailwindcss()]
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'DM Sans',
      cssVariable: '--font-dm-sans',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/DMSans-Regular.ttf'],
            weight: 400,
            style: 'normal'
          },
          {
            src: ['./src/assets/fonts/DMSans-Medium.ttf'],
            weight: 500,
            style: 'normal'
          },
          {
            src: ['./src/assets/fonts/DMSans-SemiBold.ttf'],
            weight: 600,
            style: 'normal'
          },
          {
            src: ['./src/assets/fonts/DMSans-Bold.ttf'],
            weight: 700,
            style: 'normal'
          }
        ]
      }
    },
  ]
});

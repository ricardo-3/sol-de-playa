import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
  site: 'https://ricardo-3.github.io',
  base: process.env.GITHUB_ACTIONS ? '/sol-de-playa/viajes' : '/',
  output: 'static',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
});

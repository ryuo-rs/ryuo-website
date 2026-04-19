import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://ryuo-rs.github.io',
  base: '/ryuo-website',
  vite: {
    plugins: [tailwindcss()],
  },
});

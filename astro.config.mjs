import { defineConfig } from 'astro/config';

// The site is one folder of a larger one, which Jekyll serves. Jekyll drops
// files and folders that start with an underscore, so the assets have plain names.
export default defineConfig({
  site: 'https://wildanimalmusic.com',
  base: '/residuals',
  // Astro's default drops the space where a line of text breaks before a link.
  compressHTML: true,
  build: { assets: 'assets' },
  vite: {
    build: { rollupOptions: { output: { assetFileNames: 'assets/site.[hash][extname]' } } },
  },
});

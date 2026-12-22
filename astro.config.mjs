import { defineConfig } from 'astro/config';

// The site is one folder of a larger one, which Jekyll serves. Jekyll drops
// files and folders that start with an underscore, so the assets have plain names.
export default defineConfig({
  site: 'https://wildanimalmusic.com',
  base: '/residuals',
  build: { assets: 'assets' },
  vite: {
    build: { rollupOptions: { output: { assetFileNames: 'assets/site.[hash][extname]' } } },
  },
});

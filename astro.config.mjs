import { defineConfig } from 'astro/config';

// ATLAS_SITE and ATLAS_BASE are set by the deploy workflow once the
// repository has a home; local builds serve from the root.
export default defineConfig({
  site: process.env.ATLAS_SITE,
  base: process.env.ATLAS_BASE || '/',
});

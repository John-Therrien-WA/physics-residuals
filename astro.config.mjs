import { defineConfig } from 'astro/config';

// Set ATLAS_SITE and ATLAS_BASE when building for a host that serves the site
// from a subfolder; local builds serve from the root.
export default defineConfig({
  site: process.env.ATLAS_SITE,
  base: process.env.ATLAS_BASE || '/',
});

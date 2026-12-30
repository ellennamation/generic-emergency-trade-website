import { defineConfig } from 'astro/config';

// SITE_BASE lets the same build run at a domain root or under a sub-path
// (for example GitHub Pages: SITE_BASE=/generic-emergency-trade-website).
export default defineConfig({
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});

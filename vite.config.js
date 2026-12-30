// ============================================================
// vite.config.js — Vite build configuration.
// base is '/' so clean URLs such as /signup work correctly.
// Vite dev and preview servers already return index.html
// for unknown routes (SPA fallback), so refreshing the
// browser on /signup or /login works during development.
// For production hosting, rewrite every route to
// index.html. Ready-made files are included:
//   public/_redirects  -> Netlify
//   vercel.json        -> Vercel
// ============================================================
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/',
});

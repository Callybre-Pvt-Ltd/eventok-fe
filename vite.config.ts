import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// Vercel sets this during its builds. Link previews need an absolute image address.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = productionHost ? `https://${productionHost}` : '';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'site-url',
      transformIndexHtml: html => html.replaceAll('__SITE_URL__', siteUrl),
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});

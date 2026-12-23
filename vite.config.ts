import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { prerenderPages } from './prerender.ts';

// Vercel sets this during its builds. Search engines and link previews need full addresses.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = `https://${productionHost || 'eventok.in'}`;

export default defineConfig({
  plugins: [react(), prerenderPages(siteUrl)],
  define: {
    __IMAGE_OPTIMIZER__: JSON.stringify(Boolean(process.env.VERCEL)),
  },
  build: {
    rolldownOptions: {
      output: {
        // Libraries every page needs. They rarely change, so browsers keep them between releases.
        codeSplitting: {
          groups: [
            {
              name: 'react',
              test: /node_modules\/(react|react-dom|react-router|react-router-dom|scheduler|styled-components)\//,
            },
            { name: 'clerk', test: /node_modules\/@clerk\// },
            {
              name: 'data',
              test: /node_modules\/(@tanstack|i18next|react-i18next)\//,
            },
          ],
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});

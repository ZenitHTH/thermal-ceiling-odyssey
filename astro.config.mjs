import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  // ESSENTIAL: Set base to empty or ./ for relative paths
  base: './',
  build: {
    format: 'file' // Prevents folder/index.html nesting
  },
  integrations: [react(), tailwind()],
});

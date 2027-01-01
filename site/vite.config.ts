import { readdirSync } from 'node:fs';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Relative paths work both on salemcanaan.org and on github.io/salem.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  define: {
    __PHOTO_FILES__: JSON.stringify(
      readdirSync('public/photos', { recursive: true }).map((file) => String(file).replaceAll('\\', '/'))
    ),
  },
});

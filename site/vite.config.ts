import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Relative paths work both on salemcanaan.org and on github.io/salem.
export default defineConfig({ base: './', plugins: [react(), tailwindcss()] });

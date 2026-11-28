import { defineConfig } from 'vite';
import { writeFileSync } from 'node:fs';
import { securityHeaders } from './security-headers.js';

// Écrit les mêmes en-têtes dans dist/_headers pour les hébergeurs qui le lisent (Netlify, Cloudflare Pages).
const headersFile = {
  name: 'maisonfit-security-headers',
  closeBundle() {
    const lines = ['/*', ...Object.entries(securityHeaders).map(([k, v]) => `  ${k}: ${v}`)];
    writeFileSync('dist/_headers', lines.join('\n') + '\n');
  },
};

export default defineConfig({
  base: './',
  build: { outDir: 'dist' },
  plugins: [headersFile],
  server: { headers: securityHeaders },
  preview: { headers: securityHeaders },
});

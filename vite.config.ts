import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
};

function serveLocalAutoriaGame(req: IncomingMessage, res: ServerResponse, next: () => void) {
  const urlPath = (req.url || '').split('?')[0];
  if (!urlPath.startsWith('/AutoriaGame')) {
    next();
    return;
  }

  const gameRoot = path.resolve(import.meta.dirname, '../AutoriaGame');
  if (!fs.existsSync(gameRoot)) {
    next();
    return;
  }

  const rel = urlPath === '/AutoriaGame' || urlPath === '/AutoriaGame/'
    ? 'index.html'
    : urlPath.replace(/^\/AutoriaGame\/+/, '');
  const safeRel = path.normalize(rel).replace(/^(\.\.(\/|\\|$))+/, '');
  let target = path.resolve(gameRoot, safeRel);

  if (!target.startsWith(gameRoot)) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
    target = path.join(target, 'index.html');
  }

  if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
    next();
    return;
  }

  const ext = path.extname(target).toLowerCase();
  res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
  fs.createReadStream(target).pipe(res);
}

function localAutoriaGamePlugin(): Plugin {
  return {
    name: 'local-autoria-game-middleware',
    configureServer(server) {
      server.middlewares.use(serveLocalAutoriaGame);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveLocalAutoriaGame);
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), localAutoriaGamePlugin()],
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/framer-motion')) return 'motion';
          if (id.includes('node_modules/lucide-react')) return 'icons';
          if (
            id.includes('node_modules/react') ||
            id.includes('node_modules/react-dom') ||
            id.includes('node_modules/react-router')
          ) {
            return 'vendor';
          }
          return undefined;
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
    include: ['src/**/*.test.{ts,tsx}'],
  },
});

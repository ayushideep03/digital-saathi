import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'node:path';
import type { IncomingMessage } from 'node:http';

/**
 * Local development bridge for the serverless functions in /api.
 * On Vercel these files are deployed as functions; locally we load them
 * through Vite's SSR loader so `npm run dev` runs the real backend code.
 */
function devApi(): Plugin {
  return {
    name: 'digital-saathi-dev-api',
    configureServer(server) {
      // Same password gate as production (middleware.ts), so it can be tested locally.
      server.middlewares.use(async (req, res, next) => {
        try {
          const { gate } = await server.ssrLoadModule('/server/siteGate.ts');
          const decision: { block?: Response; setCookie?: string } = await gate(new Request(`http://localhost${req.url}`, {
            method: req.method === 'GET' || req.method === 'HEAD' ? req.method : 'POST',
            headers: req.headers as Record<string, string>,
          }));
          // Vite's own dev assets (/@vite, /src, /node_modules) also need the unlock cookie.
          const blocked = decision.block;
          if (!blocked) {
            if (decision.setCookie) res.setHeader('set-cookie', decision.setCookie);
            res.setHeader('cache-control', 'no-store');
            return next();
          }
          res.statusCode = blocked.status;
          blocked.headers.forEach((v, k) => res.setHeader(k, v));
          res.end(Buffer.from(await blocked.arrayBuffer()));
        } catch (err) {
          // Fail closed: never serve the app if the gate itself errors.
          server.config.logger.error(String(err));
          res.statusCode = 500;
          res.end('Gate error');
        }
      });
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/')) return next();
        const name = req.url.slice(5).split('?')[0].replace(/[^a-z0-9-]/gi, '');
        try {
          const mod = await server.ssrLoadModule(`/api/${name}.ts`);
          const handler = mod[req.method ?? 'GET'];
          if (typeof handler !== 'function') {
            res.statusCode = 405;
            return res.end(JSON.stringify({ error: 'method_not_allowed' }));
          }
          const body = await readBody(req);
          const request = new Request(`http://localhost${req.url}`, {
            method: req.method,
            headers: req.headers as Record<string, string>,
            body: body.length && req.method !== 'GET' ? body : undefined,
          });
          const response: Response = await handler(request);
          res.statusCode = response.status;
          response.headers.forEach((v, k) => { if (k !== 'set-cookie') res.setHeader(k, v); });
          const cookies = response.headers.getSetCookie?.() ?? [];
          if (cookies.length) res.setHeader('set-cookie', cookies);
          res.end(Buffer.from(await response.arrayBuffer()));
        } catch (err) {
          server.config.logger.error(String(err));
          res.statusCode = 404;
          res.end(JSON.stringify({ error: 'not_found' }));
        }
      });
    },
  };
}

function readBody(req: IncomingMessage): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

export default defineConfig(({ mode }) => {
  // Expose server-only secrets (e.g. ANTHROPIC_API_KEY) to the dev API bridge.
  const env = loadEnv(mode, process.cwd(), '');
  for (const [k, v] of Object.entries(env)) if (!(k in process.env)) process.env[k] = v;

  return {
    resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
    plugins: [
      react(),
      tailwindcss(),
      devApi(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['icons/*.svg', 'icons/*.png'],
        manifest: {
          name: 'Digital Saathi',
          short_name: 'Saathi',
          description: 'Tap. Speak. Learn. Stay Safe. A simple guide for anyone who finds mobile phones difficult, especially senior citizens.',
          lang: 'en-IN',
          theme_color: '#17324D',
          background_color: '#FAF8F3',
          display: 'standalone',
          start_url: '/',
          icons: [
            { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
            { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          ],
        },
        workbox: {
          // Precache the app shell and all bundled lesson content so
          // lessons, quizzes, illustrations and safety info work offline.
          // index.html is NOT precached: every page load must reach the server,
          // which asks for the password. Scripts, lesson content and images are
          // cached, so an open app keeps working if the connection drops.
          globPatterns: ['**/*.{js,css,svg,png,woff2}', 'offline.html'],
          // Page loads are never handled by the service worker: the server asks for
          // the password on every load, and a re-sent load can look like a file request.
          navigateFallback: null,
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i,
              handler: 'CacheFirst',
              options: { cacheName: 'google-fonts', expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 } },
            },
          ],
        },
      }),
    ],
    test: { environment: 'node', include: ['src/**/*.test.ts', 'server/**/*.test.ts'] },
  };
});

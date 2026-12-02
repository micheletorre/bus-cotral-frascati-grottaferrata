import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { fetchLiveBuses, fetchRideTimeline, parseRouteParams } from './api/_lib/cotral';

function localBusesApiPlugin(): Plugin {
  return {
    name: 'local-buses-api',
    configureServer(server) {
      server.middlewares.use('/api/buses', async (req, res) => {
        const url = new URL(req.url ?? '', 'http://localhost');
        const { from, to } = parseRouteParams(
          url.searchParams.get('from') ?? undefined,
          url.searchParams.get('to') ?? undefined
        );

        res.setHeader('Content-Type', 'application/json');
        try {
          const payload = await fetchLiveBuses(from, to);
          res.statusCode = 200;
          res.end(JSON.stringify(payload));
        } catch (error) {
          res.statusCode = 502;
          res.end(
            JSON.stringify({
              error: 'LIVE_UNAVAILABLE',
              message:
                error instanceof Error ? error.message : 'Upstream error',
            })
          );
        }
      });

      server.middlewares.use('/api/ride', async (req, res) => {
        const url = new URL(req.url ?? '', 'http://localhost');
        const id = (url.searchParams.get('id') ?? '').trim();
        const isLive = url.searchParams.get('isLive') !== 'false';

        res.setHeader('Content-Type', 'application/json');
        if (!id || !/^\d+$/.test(id)) {
          res.statusCode = 400;
          res.end(JSON.stringify({ error: 'INVALID_RIDE_ID' }));
          return;
        }
        try {
          const payload = await fetchRideTimeline(id, isLive);
          res.statusCode = 200;
          res.end(JSON.stringify(payload));
        } catch (error) {
          res.statusCode = 502;
          res.end(
            JSON.stringify({
              error: 'RIDE_UNAVAILABLE',
              message:
                error instanceof Error ? error.message : 'Upstream ride error',
            })
          );
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    localBusesApiPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'],
      manifest: {
        name: 'Bus Cotral · Frascati ⇄ Grottaferrata',
        short_name: 'Cotral FG',
        description:
          'Orari e arrivi in tempo reale dei bus Cotral tra Frascati Stazione FS (Piazza Marconi) e Grottaferrata (Piazza Tulliano)',
        theme_color: '#0b1120',
        background_color: '#0b1120',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        lang: 'it',
        icons: [
          {
            src: '/icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webmanifest}'],
        runtimeCaching: [
          {
            urlPattern: /^\/api\/buses/,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'buses-live-cache',
              networkTimeoutSeconds: 6,
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 15,
              },
            },
          },
        ],
      },
    }),
  ],
});

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

const fontCache = (name, pattern) => ({
  urlPattern: pattern,
  handler: 'CacheFirst',
  options: {
    cacheName: name,
    expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 },
    cacheableResponse: { statuses: [0, 200] },
  },
})

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png', 'notification-click.js'],
      manifest: {
        name: 'صومك صحتك',
        short_name: 'صومك صحتك',
        description: 'تطبيق عربي للصيام المتقطع: مؤقت، وتذكير، وسجل، وإحصائيات.',
        lang: 'ar',
        dir: 'rtl',
        start_url: '.',
        scope: '.',
        display: 'standalone',
        background_color: '#5A1428',
        theme_color: '#5A1428',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        navigateFallback: 'index.html',
        importScripts: ['notification-click.js'],
        runtimeCaching: [
          fontCache('google-fonts-css', /^https:\/\/fonts\.googleapis\.com\/.*/),
          fontCache('google-fonts-files', /^https:\/\/fonts\.gstatic\.com\/.*/),
        ],
      },
    }),
  ],
})

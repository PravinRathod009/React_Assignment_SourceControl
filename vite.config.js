import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    // Offline support: at build time this lists every file the site needs (JS, CSS, fonts, icons, index.html)
    // and generates a service worker that saves them in the browser's cache on the first visit.
    VitePWA({
      registerType: 'prompt', // a new version waits until the visitor taps "Reload" (see PwaStatus.jsx)
      injectRegister: false, // we register it ourselves with useRegisterSW
      includeAssets: ['favicon.svg', 'apple-touch-icon.png', 'robots.txt'],
      manifest: {
        name: 'SourceControl',
        short_name: 'SourceControl',
        description: 'AI should earn your trust.',
        theme_color: '#0b1530',
        background_color: '#0b1530',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        navigateFallback: '/index.html', // /contact (or any page) opened offline still gets the app
        cleanupOutdatedCaches: true,
        clientsClaim: true,
      },
    }),
  ],
  build: {
    target: 'es2019',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        // Keep vendor code in its own long-cached chunk
        manualChunks: { react: ['react', 'react-dom', 'react-router-dom'] },
      },
    },
  },
})

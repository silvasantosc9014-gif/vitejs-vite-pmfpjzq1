import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png', 'masked-icon.svg'],
      manifest: {
        name: 'Palpites de Futebol IA',
        short_name: 'PalpitesIA',
        description: 'Seu aplicativo exclusivo de palpites de futebol',
        theme_color: '#10b981', // Uma cor verde bonita para combinar com futebol
        background_color: '#ffffff',
        display: 'standalone', // Isso faz ele abrir sem a barra de navegação, igual app nativo!
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})
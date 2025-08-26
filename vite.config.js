import { defineConfig } from 'vite'

export default defineConfig({
  root: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      input: {
        main: 'index.html',
        beranda: 'pages/beranda.html',
        backend: 'pages/backend.html',
        database: 'pages/database.html',
        frontend: 'pages/frontend.html',
        kontak: 'pages/kontak.html',
        'programming-guide': 'pages/programming-guide.html'
      }
    }
  },
  server: {
    port: 3000,
    open: true
  }
})

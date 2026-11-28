import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Content Security Policy: only allow files from this website,
// plus the Google Maps embed on the Contact page.
const csp = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  'frame-src https://www.google.com https://maps.google.com',
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ')

// Adds the CSP <meta> tag to index.html in the production build only
// (the dev server needs inline scripts for hot reload).
function cspMetaTag() {
  return {
    name: 'csp-meta-tag',
    apply: 'build',
    transformIndexHtml() {
      return [
        {
          tag: 'meta',
          attrs: { 'http-equiv': 'Content-Security-Policy', content: csp },
          injectTo: 'head-prepend',
        },
      ]
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), cspMetaTag()],
  build: {
    sourcemap: false, // don't publish original source code
  },
})

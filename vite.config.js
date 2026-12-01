import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { BRAND } from './src/data/brand.js'

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Fills the %BRAND_*% / %ROBOTS% placeholders in index.html from src/data/brand.js, so the
// <title>, description and noindex follow the same per-client config as the app.
function brandHtml() {
  const values = {
    BRAND_NAME: BRAND.name,
    BRAND_PAGE_TITLE: BRAND.pageTitle,
    BRAND_DESCRIPTION: BRAND.description,
    ROBOTS: BRAND.demo.enabled ? 'noindex' : 'index, follow',
  }
  return {
    name: 'brand-html',
    transformIndexHtml(html) {
      return html.replace(/%(BRAND_[A-Z_]+|ROBOTS)%/g, (m, key) => (key in values ? escapeHtml(values[key]) : m))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), brandHtml()],
})

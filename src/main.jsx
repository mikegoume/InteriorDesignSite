import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './styles/global.css'
import App from './App.jsx'
import { BRAND, CSS_COLOR_VARS } from './data/brand'

// Brand colors → CSS custom properties (inline on <html>, so they win over global.css).
Object.entries(BRAND.colors).forEach(([key, value]) => {
  if (CSS_COLOR_VARS[key]) document.documentElement.style.setProperty(CSS_COLOR_VARS[key], value)
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

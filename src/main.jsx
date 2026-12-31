import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './iconos.css'
import './i18n/i18n.js'
import App from './app/App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

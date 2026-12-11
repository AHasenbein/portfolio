import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// The in-page text editor exists only in development; the production build leaves it out.
if (import.meta.env.DEV) import('./editor/textEditor.js').then((m) => m.mount())

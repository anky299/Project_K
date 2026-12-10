import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/fraunces/full.css'
import '@fontsource-variable/fraunces/full-italic.css'
import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource/kalam/latin-400.css'
import '@fontsource/kalam/devanagari-400.css'
import '@fontsource/tiro-devanagari-hindi/devanagari-400.css'
import '@fontsource/hind/devanagari-400.css'
import '@fontsource/hind/devanagari-600.css'
import './style.css'
import './hero.css'
import './components/teacher.css'
import './components/courtyard.css'
import './components/finale.css'
import { LangProvider, preferredLanguage } from './utils/lang'
import App from './App'
const root = document.getElementById('root')
const initialLanguage = preferredLanguage()
const app = (
  <React.StrictMode>
    <LangProvider initialLanguage={initialLanguage}>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </BrowserRouter>
    </LangProvider>
  </React.StrictMode>
)
if (
  location.pathname === '/' &&
  root.hasChildNodes() &&
  initialLanguage === document.documentElement.lang
)
  hydrateRoot(root, app)
else createRoot(root).render(app)

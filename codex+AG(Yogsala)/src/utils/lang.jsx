import React, {
  startTransition,
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'
import { ui } from '../content/strings'
import { seo } from '../content/seo'
const Language = createContext(null)
export function preferredLanguage() {
  if (typeof window === 'undefined') return 'en'
  try {
    const saved = localStorage.getItem('yogsala-language')
    if (['en', 'hi'].includes(saved)) return saved
  } catch {}
  return navigator.language.startsWith('hi') ? 'hi' : 'en'
}
export function LangProvider({ children, initialLanguage = 'en' }) {
  const [lang, setLanguage] = useState(initialLanguage)
  useEffect(() => {
    document.documentElement.lang = lang
    if (location.pathname.startsWith('/programs')) return
    document.title = seo.title[lang]
    document.querySelector('meta[name=description]').content =
      seo.description[lang]
  }, [lang])
  const set = (value) => {
    startTransition(() => setLanguage(value))
    try {
      localStorage.setItem('yogsala-language', value)
    } catch {}
  }
  const t = (o) => o?.[lang] ?? ''
  return (
    <Language.Provider value={{ lang, set, t, s: (k) => t(ui[k]) }}>
      {children}
    </Language.Provider>
  )
}
export const useLang = () => useContext(Language)

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useLang } from './lang'
import { useReducedMotion } from './motion'

gsap.registerPlugin(ScrollTrigger)

const ScrollCtx = createContext({
  lock: () => () => {},
  refresh: () => {},
  scrollTo: () => {},
})

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

export function ScrollProvider({ children }) {
  const reduced = useReducedMotion()
  const { lang } = useLang()
  const { pathname } = useLocation()
  const lenisRef = useRef(null)
  const lockCount = useRef(0)
  const refreshTimer = useRef(null)

  const refresh = useCallback(() => {
    clearTimeout(refreshTimer.current)
    refreshTimer.current = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 200)
  }, [])

  const lock = useCallback(() => {
    lockCount.current += 1
    if (lockCount.current === 1) {
      lenisRef.current?.stop()
    }
    let released = false
    return () => {
      if (released) return
      released = true
      lockCount.current = Math.max(0, lockCount.current - 1)
      if (lockCount.current === 0) {
        lenisRef.current?.start()
      }
    }
  }, [])

  const scrollTo = useCallback(
    (target, opts = {}) => {
      const nav = document.querySelector('header')
      const offset = -(nav?.offsetHeight || 78)
      if (lenisRef.current && !reduced) {
        lenisRef.current.scrollTo(target, {
          offset,
          duration: 1.2,
          easing: easeOutCubic,
          ...opts,
        })
      } else if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'auto' })
      } else {
        const el =
          typeof target === 'string' ? document.querySelector(target) : target
        el?.scrollIntoView({ behavior: 'auto' })
      }
    },
    [reduced],
  )

  useEffect(() => {
    if (reduced) {
      lenisRef.current = null
      return
    }
    const lenis = new Lenis({
      duration: 1.1,
      easing: easeOutCubic,
      wheelMultiplier: 1,
      smoothWheel: true,
      syncTouch: false,
      prevent: (n) => Boolean(n.closest?.('[data-lenis-prevent]')),
    })
    window.__LENIS_COUNT = (window.__LENIS_COUNT || 0) + 1
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = () => lenis.raf(performance.now())
    gsap.ticker.add(tick)

    if (lockCount.current > 0) lenis.stop()

    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]')
      if (!a || e.defaultPrevented || a.getAttribute('href') === '#') return
      const id = a.getAttribute('href')
      const target = document.querySelector(id)
      if (!target) return
      e.preventDefault()
      scrollTo(target)
    }
    document.addEventListener('click', onClick)
    document.fonts?.ready.then(refresh)

    return () => {
      document.removeEventListener('click', onClick)
      gsap.ticker.remove(tick)
      lenis.destroy()
      window.__LENIS_COUNT = Math.max(0, (window.__LENIS_COUNT || 1) - 1)
      lenisRef.current = null
    }
  }, [reduced, refresh, scrollTo])

  // Refresh ScrollTrigger when language or route changes, and reset any stuck scroll locks on route change
  useEffect(() => {
    lockCount.current = 0
    lenisRef.current?.start()
    refresh()
  }, [lang, pathname, refresh])

  return (
    <ScrollCtx.Provider value={{ lock, refresh, scrollTo }}>
      {children}
    </ScrollCtx.Provider>
  )
}

export const useScrollEngine = () => useContext(ScrollCtx)


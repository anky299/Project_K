import React, { createContext, useContext, useEffect, useState } from 'react'

const TierCtx = createContext({
  tier: 'full',
  isLite: false,
  isTouch: false,
})

function detectInitialLite() {
  if (typeof window === 'undefined') return false
  const override = new URLSearchParams(window.location.search).get('tier')
  if (override === 'lite') return true
  if (override === 'full') return false
  if (!matchMedia('(width < 768px)').matches) return false
  const nav = navigator
  const conn = nav.connection || nav.mozConnection || nav.webkitConnection
  if (conn?.saveData) return true
  if (['slow-2g', '2g', '3g'].includes(conn?.effectiveType)) return true
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4) return true
  if (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4) return true
  return false
}

export function TierProvider({ children }) {
  const [tier, setTier] = useState(() => (detectInitialLite() ? 'lite' : 'full'))
  const [isTouch, setIsTouch] = useState(
    () =>
      typeof window !== 'undefined' &&
      !matchMedia('(hover: hover) and (pointer: fine)').matches,
  )

  useEffect(() => {
    document.documentElement.dataset.tier = tier
  }, [tier])

  useEffect(() => {
    const mq = matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => setIsTouch(!mq.matches)
    mq.addEventListener('change', sync)

    // Measure first 60 frames during startup if not overridden
    const override = new URLSearchParams(window.location.search).get('tier')
    const visibility = new AbortController()
    let raf = 0
    if (!override && tier === 'full' && matchMedia('(width < 768px)').matches) {
      let frames = 0
      let start
      const check = (now) => {
        if (document.hidden) {
          frames = 0
          start = undefined
        } else if (start === undefined) {
          start = now
        } else {
          frames += 1
        }
        if (frames < 60) {
          raf = requestAnimationFrame(check)
        } else {
          const fps = (frames * 1000) / Math.max(1, now - start)
          if (fps < 40) setTier('lite')
        }
      }
      const restart = () => {
        frames = 0
        start = undefined
      }
      document.addEventListener('visibilitychange', restart, { signal: visibility.signal })
      raf = requestAnimationFrame(check)
    }

    // Keep focused inputs scrolled above mobile keyboard
    let lastFocus = null
    const onFocusIn = (e) => {
      if (e.target?.matches?.('input, textarea')) {
        lastFocus = e.target
        document.documentElement.dataset.keyboard = 'open'
        setTimeout(() => {
          lastFocus?.scrollIntoView?.({ block: 'center', behavior: 'smooth' })
        }, 120)
      }
    }
    const onFocusOut = () => {
      setTimeout(() => {
        if (!document.activeElement?.matches?.('input, textarea')) {
          delete document.documentElement.dataset.keyboard
        }
      }, 80)
    }
    const onResize = () => {
      if (document.activeElement?.matches?.('input, textarea')) {
        document.activeElement.scrollIntoView?.({ block: 'center', behavior: 'smooth' })
      }
    }
    document.addEventListener('focusin', onFocusIn)
    document.addEventListener('focusout', onFocusOut)
    window.visualViewport?.addEventListener('resize', onResize)

    return () => {
      visibility.abort()
      cancelAnimationFrame(raf)
      mq.removeEventListener('change', sync)
      document.removeEventListener('focusin', onFocusIn)
      document.removeEventListener('focusout', onFocusOut)
      window.visualViewport?.removeEventListener('resize', onResize)
    }
  }, [tier])

  return (
    <TierCtx.Provider value={{ tier, isLite: tier === 'lite', isTouch }}>
      {children}
    </TierCtx.Provider>
  )
}

export const useTier = () => useContext(TierCtx)


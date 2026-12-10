import React, { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from './motion'

export const REVEAL_CONFIG = {
  ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
  heading: { staggerMs: 60, durationMs: 600, risePx: 12, margin: '0px 0px -15% 0px' },
  body: { delayMs: 120, durationMs: 700, risePx: 16, margin: '0px 0px -12% 0px' },
  small: { staggerMs: 70, maxStaggerMs: 500, durationMs: 500, risePx: 12, margin: '0px 0px -12% 0px' },
  media: { durationMs: 800, scaleFrom: 0.97, margin: '0px 0px -12% 0px' },
  maxDelayMs: 400,
  safetyMs: 800,
  reducedFadeMs: 200,
}

const debugListeners = new Set()
const activeReveals = new Map()

export function getRevealDebugSnapshot() {
  return [...activeReveals.values()]
}
export function subscribeRevealDebug(fn) {
  debugListeners.add(fn)
  return () => debugListeners.delete(fn)
}
function recordDebug(id, entry) {
  activeReveals.set(id, entry)
  debugListeners.forEach((fn) => fn())
}

let uid = 0

export function useReveal(ref, { margin = REVEAL_CONFIG.body.margin, forcedActive, label = '' } = {}) {
  const reduced = useReducedMotion()
  const [seen, setSeen] = useState(false)
  const idRef = useRef(null)
  if (idRef.current === null) idRef.current = ++uid

  useEffect(() => {
    if (forcedActive !== undefined) {
      if (forcedActive) setSeen(true)
      return
    }
    const el = ref.current
    if (!el || seen) return

    let safetyTimer = null
    const triggerReveal = (reason) => {
      clearTimeout(safetyTimer)
      const rect = el.getBoundingClientRect()
      const pct = Math.round((rect.top / window.innerHeight) * 100)
      recordDebug(idRef.current, {
        label: label || el.tagName,
        triggerPct: pct,
        reason,
      })
      setSeen(true)
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect()
          triggerReveal('io')
        }
      },
      { rootMargin: margin, threshold: 0.01 },
    )
    io.observe(el)

    // Safety net: if element is >= 40% inside viewport for 800ms and still hidden, reveal immediately
    const safetyIo = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
          if (!safetyTimer) {
            safetyTimer = setTimeout(() => {
              io.disconnect()
              safetyIo.disconnect()
              triggerReveal('safety-800ms')
            }, REVEAL_CONFIG.safetyMs)
          }
        } else {
          clearTimeout(safetyTimer)
          safetyTimer = null
        }
      },
      { threshold: 0.4 },
    )
    safetyIo.observe(el)

    return () => {
      clearTimeout(safetyTimer)
      io.disconnect()
      safetyIo.disconnect()
    }
  }, [ref, margin, forcedActive, seen, label])

  return forcedActive !== undefined ? Boolean(forcedActive) || seen : seen || reduced
}

export function Reveal({
  as: Tag = 'div',
  kind = 'body',
  delay = 0,
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null)
  const cfg = REVEAL_CONFIG[kind] || REVEAL_CONFIG.body
  const clampedDelay = Math.min(REVEAL_CONFIG.maxDelayMs, Math.max(0, delay))
  const revealed = useReveal(ref, { margin: cfg.margin, label: kind })

  return (
    <Tag
      ref={ref}
      data-reveal={kind}
      data-revealed={revealed}
      className={`u-reveal u-reveal-${kind} ${className}`.trim()}
      style={{ '--reveal-delay': `${clampedDelay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}


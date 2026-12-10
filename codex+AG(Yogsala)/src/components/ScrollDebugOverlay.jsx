import React, { useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useTier } from '../utils/tier'
import { getRevealDebugSnapshot, subscribeRevealDebug } from '../utils/reveal'

export default function ScrollDebugOverlay() {
  const { tier } = useTier()
  const enabledByUrl =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('debug') === '1'
  const [open, setOpen] = useState(enabledByUrl)
  const [fps, setFps] = useState(60)
  const [triggers, setTriggers] = useState(0)
  const [reveals, setReveals] = useState([])

  useEffect(() => {
    if (!enabledByUrl && !import.meta.env.DEV) return
    const onKey = (e) => {
      if (
        (e.key === 'd' || e.key === 'D') &&
        !e.target.closest('input, textarea')
      ) {
        setOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [enabledByUrl])

  useEffect(() => {
    if (!open) return
    let frames = 0
    let last = performance.now()
    let raf = 0
    const loop = (now) => {
      frames += 1
      if (now - last >= 500) {
        setFps(Math.round((frames * 1000) / (now - last)))
        setTriggers(ScrollTrigger.getAll().length)
        frames = 0
        last = now
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    setReveals(getRevealDebugSnapshot().slice(-6))
    const unsub = subscribeRevealDebug(() =>
      setReveals(getRevealDebugSnapshot().slice(-6)),
    )
    return () => {
      cancelAnimationFrame(raf)
      unsub()
    }
  }, [open])

  if (!open) return null
  return (
    <aside
      aria-label="Scroll Debug Overlay"
      style={{
        position: 'fixed',
        bottom: 12,
        left: 12,
        zIndex: 99999,
        background: 'rgba(20, 23, 38, 0.92)',
        color: '#fff1d6',
        border: '1px solid rgba(245, 166, 35, 0.45)',
        borderRadius: 10,
        padding: '10px 14px',
        font: '500 12px/1.45 monospace',
        pointerEvents: 'none',
        maxWidth: 300,
      }}
    >
      <div>
        Tier: {tier} | FPS: {fps} | ST: {triggers} | Lenis:{' '}
        {typeof window !== 'undefined' ? window.__LENIS_COUNT || 0 : 0} |
        Canvas: {typeof document !== 'undefined' ? document.querySelectorAll('canvas').length : 0}
      </div>
      {reveals.map((r, i) => (
        <div key={i} style={{ opacity: 0.85 }}>
          {r.label}: {r.triggerPct}% ({r.reason})
        </div>
      ))}
    </aside>
  )
}


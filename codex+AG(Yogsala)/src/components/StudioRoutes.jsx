import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { useReducedMotion } from '../utils/motion'
import { useTier } from '../utils/tier'

function doorwayRect() {
  const rect = document.querySelector('.studio-arch')?.getBoundingClientRect()
  if (rect && rect.top < innerHeight && rect.bottom > 0) return rect.toJSON()
  const width = Math.min(innerWidth * 0.72, 410),
    height = width * 1.38
  return {
    left: (innerWidth - width) / 2,
    top: (innerHeight - height) / 2,
    width,
    height,
  }
}
function restoreHome(saved) {
  // Wait for the home layout to settle to its measured scroll height.
  let frame,
    previous = -1,
    stable = 0
  const started = performance.now()
  function restore() {
    const height = document.documentElement.scrollHeight
    stable = height === previous ? stable + 1 : 0
    previous = height
    window.scrollTo({ top: saved, behavior: 'instant' })
    if (performance.now() - started < 1200 && stable < 6)
      frame = requestAnimationFrame(restore)
  }
  restore()
  return () => cancelAnimationFrame(frame)
}
function HomeMount({ Home, trial, saved, returning }) {
  useLayoutEffect(() => {
    if (returning) return restoreHome(saved)
  }, [])
  return <Home trial={trial} returning={returning} />
}
export default function StudioRoutes({ Home, Studio }) {
  const location = useLocation(),
    navigate = useNavigate(),
    reduced = useReducedMotion(),
    { isLite } = useTier()
  const studio = location.pathname.replace(/\/$/, '') === '/programs'
  const saved = useRef(0),
    origin = useRef(null),
    last = useRef(studio),
    visited = useRef(false),
    locked = useRef(false)
  const [sweep, setSweep] = useState(null)
  const snap = () => {
    saved.current = window.scrollY
    origin.current = doorwayRect()
  }
  const enter = (url = '/programs') => {
    if (locked.current) return
    snap()
    visited.current = true
    locked.current = true
    navigate(url, { state: { fromHome: true } })
  }
  const back = () => {
    if (locked.current) return
    locked.current = true
    if (location.state?.fromHome) navigate(-1)
    else navigate('/', { replace: true })
  }
  useEffect(() => {
    const key = (e) => {
      if (
        studio &&
        e.key === 'Escape' &&
        !document.querySelector('dialog[open], [role=dialog]')
      )
        back()
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [studio, location.key])
  useLayoutEffect(() => {
    if (last.current === studio) return
    last.current = studio
    locked.current = true
    const simple = reduced || isLite || innerWidth < 768
    setSweep({ opening: studio, rect: origin.current || doorwayRect(), simple })
    const timer = setTimeout(
      () => {
        locked.current = false
        setSweep(null)
      },
      reduced || isLite ? 50 : simple ? 250 : 1100,
    )
    return () => clearTimeout(timer)
  }, [studio])
  const visit = (e) => {
    const a = e.target.closest('a[href]')
    if (
      !studio &&
      a &&
      !e.defaultPrevented &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.shiftKey &&
      !e.altKey &&
      e.button === 0 &&
      a.pathname === '/programs' &&
      a.origin === window.location.origin
    ) {
      e.preventDefault()
      enter(a.pathname + a.search)
    }
  }
  return (
    <div onClick={visit}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={studio ? 'studio' : 'home'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.125 : 0.23 }}
        >
          <Routes location={location}>
            <Route
              path="/"
              element={
                <HomeMount
                  Home={Home}
                  trial={() => enter('/programs?program=free-trial')}
                  saved={saved.current}
                  returning={visited.current}
                />
              }
            />
            <Route path="/programs" element={<Studio back={back} />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      {sweep && (
        <div
          className="studio-crossing"
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            pointerEvents: 'all',
          }}
        >
          {!reduced && !sweep.simple && (
            <motion.div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'radial-gradient(ellipse at center,#fff1d6,#edb763 75%,#b07d37)',
                borderRadius: '48% 48% 0 0',
                transformOrigin: 'top left',
                overflow: 'hidden',
              }}
              initial={sweep.opening ? small(sweep.rect) : full}
              animate={
                sweep.opening
                  ? { ...full, opacity: [1, 1, 0] }
                  : { ...small(sweep.rect), opacity: [0, 1, 0] }
              }
              transition={{ duration: 1.1, ease: [0.46, 0, 0.2, 1] }}
            >
              <motion.i
                style={{
                  position: 'absolute',
                  inset: '20% -30%',
                  background:
                    'radial-gradient(ellipse,#fff6da9c,transparent 66%)',
                }}
                animate={{ x: ['-30%', '30%'], rotate: [-18, 12] }}
                transition={{ duration: 1 }}
              />
              {Array.from({ length: 9 }, (_, i) => (
                <motion.i
                  key={i}
                  style={{
                    position: 'absolute',
                    left: ((i * 13) % 100) + '%',
                    top: ((i * 19) % 73) + '%',
                    width: 12,
                    height: 6,
                    borderRadius: '80% 15%',
                    background: '#cf722a',
                  }}
                  animate={{
                    y: [-24, 90],
                    x: [0, 52],
                    rotate: [-30, 100],
                    opacity: [0, 0.8, 0],
                  }}
                  transition={{ duration: 0.9, delay: i * 0.014 }}
                />
              ))}
            </motion.div>
          )}
        </div>
      )}
    </div>
  )
}
const full = { x: 0, y: 0, scaleX: 1, scaleY: 1, borderRadius: '0%' }
function small(r) {
  return {
    x: r.left,
    y: r.top,
    scaleX: r.width / innerWidth,
    scaleY: r.height / innerHeight,
    borderRadius: '48% 48% 0 0',
  }
}

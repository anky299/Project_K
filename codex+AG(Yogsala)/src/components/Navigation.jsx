import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Menu, Volume2, VolumeX } from 'lucide-react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../utils/motion'
import { useTier } from '../utils/tier'
import { useScrollEngine } from '../utils/scroll'
import { site } from '../content/site'
import { useLang } from '../utils/lang'
import { Brand, Language, Trial, Wa, WAIcon } from './Common'
import Dialog from './Dialog'

function HeaderArchOrnament() {
  return (
    <svg
      className="header-arch-ornament"
      viewBox="0 0 120 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 13C24 13 38 3.5 60 3.5C82 3.5 96 13 118 13"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M60 1.2C58.7 3.8 58.7 6.3 60 8.2C61.3 6.3 61.3 3.8 60 1.2ZM60 8.2C57.6 7.1 56.2 5.3 55.8 3.1C57.7 3.6 59.1 5.3 60 8.2ZM60 8.2C62.4 7.1 63.8 5.3 64.2 3.1C62.3 3.6 60.9 5.3 60 8.2Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function useSection() {
  const [section, setSection] = useState('home')
  const { pathname } = useLocation()
  const isPrograms = pathname.replace(/\/$/, '') === '/programs'
  useEffect(() => {
    if (isPrograms) {
      setSection('programs')
      return
    }
    let frame = 0
    const read = () => {
      frame = 0
      const sections = [...document.querySelectorAll('main>section')]
      setSection(
        sections
          .filter((n) => n.getBoundingClientRect().top < innerHeight * 0.45)
          .at(-1)?.id || 'home',
      )
    }
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    scroll()
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scroll)
    }
  }, [isPrograms])
  return isPrograms ? 'programs' : section
}

export function Navigation({ section, trial }) {
  const { lang, s, t } = useLang(),
    { pathname } = useLocation(),
    { scrollTo } = useScrollEngine(),
    [menu, toggle] = useState(false),
    [scrolled, mark] = useState(false),
    [navHidden, setNavHidden] = useState(false),
    [sound, setSound] = useState(false),
    [missing, setMissing] = useState(false),
    [underline, setUnderline] = useState({ left: 0, width: 0, visible: false }),
    audio = useRef(null),
    lastY = useRef(0),
    navRef = useRef(null),
    reduce = useReducedMotion()

  const isProgramsRoute = pathname.replace(/\/$/, '') === '/programs'
  const activeSection = isProgramsRoute ? 'programs' : section

  useEffect(() => {
    const f = () => {
      const y = scrollY
      mark(y > 20)
      if (innerWidth < 768) {
        if (y > 80 && y > lastY.current + 6) setNavHidden(true)
        else if (y < lastY.current - 6 || y <= 20) setNavHidden(false)
      } else {
        setNavHidden(false)
      }
      lastY.current = y
    }
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => {
      window.removeEventListener('scroll', f)
      audio.current?.pause()
    }
  }, [])

  const measureUnderline = useCallback(() => {
    const nav = navRef.current
    if (!nav) return
    const activeEl = nav.querySelector('a.active')
    if (!activeEl) {
      setUnderline((prev) => (prev.visible ? { ...prev, visible: false } : prev))
      return
    }
    const left = activeEl.offsetLeft
    const width = activeEl.offsetWidth
    setUnderline((prev) =>
      prev.left === left && prev.width === width && prev.visible
        ? prev
        : { left, width, visible: true },
    )
  }, [])

  useLayoutEffect(() => {
    measureUnderline()
  }, [activeSection, lang, scrolled, measureUnderline])

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const ro = new ResizeObserver(measureUnderline)
    ro.observe(nav)
    document.fonts?.ready.then(measureUnderline)
    window.addEventListener('resize', measureUnderline, { passive: true })
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measureUnderline)
    }
  }, [measureUnderline])

  const soundToggle = async () => {
    try {
      if (!audio.current) {
        audio.current = new Audio(site.audio)
        audio.current.loop = true
        audio.current.volume = 0.23
      }
      if (sound) {
        audio.current.pause()
        setSound(false)
      } else {
        await audio.current.play()
        setSound(true)
      }
    } catch {
      setMissing(true)
      setSound(false)
    }
  }

  const handleMobileLinkClick = (e, id) => {
    toggle(false)
    if (id !== 'programs' && !isProgramsRoute) {
      e.preventDefault()
      requestAnimationFrame(() => scrollTo('#' + id))
    }
  }

  const renderLinks = (isMobile = false) =>
    site.nav.map((n) => {
      const isActive = activeSection === n.id
      const href =
        n.id === 'programs'
          ? '/programs'
          : isProgramsRoute
            ? '/#' + n.id
            : '#' + n.id
      return (
        <a
          key={n.id}
          href={href}
          className={isActive ? 'active' : undefined}
          aria-current={
            isActive
              ? isProgramsRoute && n.id === 'programs'
                ? 'page'
                : 'location'
              : undefined
          }
          onClick={(e) => {
            if (isMobile) handleMobileLinkClick(e, n.id)
          }}
        >
          {t(n.label)}
        </a>
      )
    })

  const soundLabel = s(missing ? 'noAudio' : sound ? 'soundOff' : 'soundOn')

  return (
    <>
      <a className="skip" href="#main">
        {s('skip')}
      </a>
      <header className={(scrolled ? 'scrolled ' : '') + (navHidden ? 'nav-hidden' : '')}>
        <div className="wrap navbar">
          <Brand />
          <nav ref={navRef} aria-label={s('navTitle')}>
            {renderLinks(false)}
            <span
              className="nav-underline"
              aria-hidden="true"
              style={{
                transform: `translate3d(${underline.left}px, 0, 0)`,
                width: `${underline.width}px`,
                opacity: underline.visible ? 1 : 0,
              }}
            />
          </nav>
          <div className="nav-actions">
            <div className="nav-utilities">
              <Language />
              <button
                type="button"
                className="icon-btn sound"
                title={soundLabel}
                disabled={missing}
                aria-pressed={sound}
                aria-label={soundLabel}
                onClick={soundToggle}
              >
                {sound ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}
              </button>
            </div>
            <Trial onClick={trial} />
          </div>
          <button
            type="button"
            className="mobile-nav"
            aria-expanded={menu}
            aria-controls="mobile-nav-menu"
            aria-label={s('menu')}
            onClick={() => toggle(true)}
          >
            <Menu size={18} aria-hidden="true" />
            <span>{s('menuLabel')}</span>
          </button>
        </div>
        <HeaderArchOrnament />
      </header>
      {menu && (
        <Dialog
          className="menu-sheet"
          close={() => toggle(false)}
          title={s('navTitle')}
        >
          <motion.div
            id="mobile-nav-menu"
            className="menu-sheet-panel"
            initial={
              reduce
                ? { opacity: 0 }
                : { clipPath: 'ellipse(60% 0% at 50% 0%)', opacity: 0.96 }
            }
            animate={
              reduce
                ? { opacity: 1 }
                : { clipPath: 'ellipse(150% 130% at 50% 0%)', opacity: 1 }
            }
            transition={{
              duration: reduce ? 0.01 : 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="menu-sheet-head">
              <Brand onClick={() => toggle(false)} />
            </div>
            <div className="menu-sheet-arch" aria-hidden="true">
              <HeaderArchOrnament />
            </div>
            <nav aria-label={s('navTitle')}>{renderLinks(true)}</nav>
            <div className="menu-sheet-controls">
              <Language />
              <button
                type="button"
                className="menu-sound-btn"
                disabled={missing}
                aria-pressed={sound}
                aria-label={soundLabel}
                onClick={soundToggle}
              >
                {sound ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
                <span>{soundLabel}</span>
              </button>
            </div>
            <div className="menu-sheet-actions">
              <Trial
                onClick={() => {
                  toggle(false)
                  setTimeout(trial, 0)
                }}
              />
              <Wa />
            </div>
          </motion.div>
        </Dialog>
      )}
    </>
  )
}
export function Floating({ section }) {
  const { s } = useLang()
  return (
    <Wa
      className="floating-wa"
      type={section}
      label={s('wa')}
      data-hide={section === 'contact'}
    >
      <WAIcon size={26} />
    </Wa>
  )
}
export function Cursor() {
  const { isTouch } = useTier()
  const reduce = useReducedMotion()
  if (isTouch || reduce) return null
  return <CursorInner />
}
function CursorInner() {
  const dot = useRef(),
    ring = useRef()
  useEffect(() => {
    const mq = matchMedia(
      '(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)',
    )
    let x = -100,
      y = -100,
      rx = x,
      ry = y,
      raf = 0,
      active = false,
      mag = null
    const dotNode=dot.current, ringNode=ring.current
    function reset() {
      active = false
      cancelAnimationFrame(raf)
      dotNode.style.opacity = ringNode.style.opacity = 0
      if (mag) mag.style.translate = ''
      mag = null
    }
    function paint() {
      rx += (x - rx) * 0.19
      ry += (y - ry) * 0.19
      dotNode.style.transform = 'translate(' + x + 'px,' + y + 'px)'
      ringNode.style.transform =
        'translate(' +
        rx +
        'px,' +
        ry +
        'px) scale(' +
        (ringNode.dataset.over === 'yes' ? 1.5 : 1) +
        ')'
      raf = requestAnimationFrame(paint)
    }
    function move(e) {
      if (!mq.matches || e.pointerType === 'touch') {
        reset()
        return
      }
      x = e.clientX
      y = e.clientY
      if (!active) {
        active = true
        rx = x
        ry = y
        dotNode.style.opacity = '.85'
        ringNode.style.opacity = '.5'
        paint()
      }
      ringNode.dataset.over = e.target.closest?.('a,button,input,textarea')
        ? 'yes'
        : 'no'
      const target = e.target.closest?.('.magnetic')
      if (mag && target !== mag) mag.style.translate = ''
      if (target) {
        const b = target.getBoundingClientRect()
        target.style.translate =
          (x - b.left - b.width / 2) * 0.07 +
          'px ' +
          (y - b.top - b.height / 2) * 0.12 +
          'px'
      }
      mag = target
    }
    document.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', reset)
    mq.addEventListener('change', reset)
    return () => {
      reset()
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', reset)
      mq.removeEventListener('change', reset)
    }
  }, [])
  return (
    <>
      <span aria-hidden="true" className="cursor-dot" ref={dot} />
      <span aria-hidden="true" className="cursor-ring" ref={ring} />
    </>
  )
}

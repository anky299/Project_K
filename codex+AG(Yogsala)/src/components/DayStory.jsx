import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap } from 'gsap'
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Clock3,
  Sun,
  Moon,
} from 'lucide-react'
import { useLang } from '../utils/lang'
import { useReducedMotion } from '../utils/motion'
import { useTier } from '../utils/tier'
import { moments, dayText } from '../content/day'
import { headingAccents } from '../content/strings'
import { DisplayHeading } from './AccentWord'
import { Wa } from './Common'
import { Lotus } from './Art'
import { ScenePrint } from './DayIllustrations'
import DaySky, { waveShapes, closeWave } from './DaySky'
import './day-story.css'

const desktop = '(min-width:768px)'
const last = moments.length - 1
const subscribe = (callback) => {
  const q = matchMedia(desktop)
  q.addEventListener('change', callback)
  return () => q.removeEventListener('change', callback)
}
const clamp = (v) => Math.max(0, Math.min(1, v))

function Moment({ scene, index, t }) {
  const [open, toggle] = useState(false)
  return (
    <article
      className="day-moment"
      data-open={open}
      aria-labelledby={'moment-' + index}
    >
      <div className="moment-art">
        <button
          type="button"
          className="print-button"
          aria-controls={'moment-benefit-' + index}
          aria-pressed={open}
          aria-label={t(dayText.explore) + ' · ' + t(scene.practice)}
          onClick={() => toggle(!open)}
        >
          <ScenePrint index={index} />
        </button>
        <div className="moment-aside">
          <span className="moment-note">{t(scene.note)}</span>
          <span id={'moment-benefit-' + index} className="moment-benefit">
            {t(scene.benefit)}
          </span>
        </div>
      </div>
      <div className="moment-copy">
        <div className="moment-anchor" aria-hidden="true" />
        <p className="moment-time">
          {t(scene.time)} <span>·</span> {t(scene.mood)}
        </p>
        <h3 id={'moment-' + index}>{t(scene.title)}</h3>
        <p className="moment-line">{t(scene.line)}</p>
        <p className="moment-practice">
          <Lotus />
          <span>
            {t(dayText.helps)} <strong>{t(scene.practice)}</strong>
          </span>
        </p>
        <Wa
          type="message"
          data={{ message: t(scene.message) }}
          className="moment-try"
          label={t(dayText.try) + ' · ' + t(scene.practice)}
        >
          {t(dayText.try)}
          <ArrowUpRight size={16} />
        </Wa>
      </div>
    </article>
  )
}

export default function DayStory() {
  const { isLite } = useTier()
  const { s, t, lang } = useLang()
  const reduced = useReducedMotion()
  const wide = useSyncExternalStore(
    subscribe,
    () => matchMedia(desktop).matches,
    () => false,
  )

  const stage = useRef(null)
  const section = useRef(null)
  const touchStart = useRef(null)
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const [watching, setWatching] = useState(false)

  const goTo = useCallback((nextIndex) => {
    setCurrent((prev) => {
      const clamped = Math.max(0, Math.min(last, nextIndex))
      if (clamped !== prev) setDirection(clamped > prev ? 1 : -1)
      return clamped
    })
  }, [])

  useEffect(() => {
    const el = section.current
    if (!el) return
    let inView = false
    const sync = () => setWatching(inView && !document.hidden)
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      sync()
    })
    io.observe(el)
    document.addEventListener('visibilitychange', sync)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  // Gentle ambient sky wave motion when visible (no scroll-pinning or scroll-scrub).
  useEffect(() => {
    const el = stage.current
    if (!el || reduced || isLite) return
    const waves = []
    const ctx = gsap.context(() => {
      el.querySelectorAll('[data-wave]').forEach((node, i) => {
        waves.push(
          gsap.to(node, {
            attr: { d: waveShapes[i][1] + closeWave },
            xPercent: i % 2 ? 1 : -1.4,
            duration: 14 + i * 4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            paused: true,
          }),
        )
      })
    }, el)
    const syncMotion = () => {
      const active =
        el.closest('#why')?.dataset.watching === 'true' && !document.hidden
      waves.forEach((w) => w.paused(!active))
    }
    syncMotion()
    const observer = new MutationObserver(syncMotion)
    observer.observe(section.current, {
      attributes: true,
      attributeFilter: ['data-watching'],
    })
    document.addEventListener('visibilitychange', syncMotion)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', syncMotion)
      ctx.revert()
    }
  }, [reduced, isLite])

  // Sync sky, sun/moon orb, salutation pose, and night palette to the selected moment.
  useEffect(() => {
    const el = stage.current
    if (!el) return
    const p = current / last
    const sky = [...el.querySelectorAll('[data-sky]')]
    const poses = [...el.querySelectorAll('[data-salutation]')]
    const sun = el.querySelector('[data-sun]')
    const moon = el.querySelector('[data-moon]')
    const orb = el.querySelector('[data-orbit-light]')

    el.style.setProperty('--day-progress', p)

    const night = clamp((p - 0.76) / 0.24)
    el.dataset.night = String(night > 0.47)
    const r = Math.round(255 + (42 - 255) * night)
    const g = Math.round(241 + (27 - 241) * night)
    const b = Math.round(220 + (20 - 220) * night)
    el.style.setProperty('--scrim-rgb', `${r} ${g} ${b}`)

    if (reduced) {
      sky.forEach((node, k) => {
        node.style.opacity = k === 0 ? 1 : 0
      })
    } else {
      sky.forEach((node, k) => {
        node.style.opacity = k <= current ? 1 : 0
      })
    }

    const poseIndex = Math.round(p * (poses.length - 1))
    poses.forEach((node, k) => {
      node.style.opacity = k === poseIndex ? 1 : 0
    })

    if (orb) {
      orb.setAttribute(
        'transform',
        `translate(${18 + 324 * p} ${96 - 280 * p * (1 - p)})`,
      )
    }
    if (sun) sun.style.opacity = 1 - night
    if (moon) moon.style.opacity = night
  }, [current, reduced])

  const handleKeyDown = (e) => {
    if (e.target.closest('input, textarea, select')) return
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goTo(current - 1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      goTo(current + 1)
    }
  }

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return
    touchStart.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    }
  }

  const handleTouchEnd = (e) => {
    const start = touchStart.current
    touchStart.current = null
    if (!start || e.changedTouches.length !== 1) return
    const dx = e.changedTouches[0].clientX - start.x
    const dy = e.changedTouches[0].clientY - start.y
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      goTo(dx < 0 ? current + 1 : current - 1)
    }
  }

  const stepLabel =
    (current + 1).toLocaleString(lang === 'hi' ? 'hi-IN-u-nu-deva' : 'en') +
    ' / ' +
    (5).toLocaleString(lang === 'hi' ? 'hi-IN-u-nu-deva' : 'en') +
    ' ' +
    t(dayText.moments)

  return (
    <section
      id="why"
      aria-labelledby="why-heading"
      ref={section}
      className="day-story"
      data-watching={watching}
    >
      <div className="story-seam" aria-hidden="true">
        <svg preserveAspectRatio="none" viewBox="0 0 1440 40">
          <path
            d="M0 20Q150 7 327 24T668 21T1042 24T1440 12V40H0Z"
            fill="#ffdfc1"
          />
        </svg>
      </div>
      <div
        className="day-stage"
        ref={stage}
        onKeyDown={handleKeyDown}
      >
        <DaySky wide={wide} reduced={reduced} />
        <div className="day-layout">
          <div className="day-heading">
            <div className="day-kicker">{s('whyLabel')}</div>
            <DisplayHeading
              id="why-heading"
              parts={headingAccents.whyTitle[lang]}
              tone="light"
            />
            <p>{s('whyLead')}</p>
          </div>
          <div className="day-clock" aria-live="polite">
            <Clock3 size={16} aria-hidden="true" />
            <span>
              {t(moments[current].time)} · {t(moments[current].mood)}
            </span>
          </div>
          <div
            className="day-window"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current}
                className="day-moment-frame"
                initial={
                  reduced
                    ? false
                    : { opacity: 0, x: direction * 18 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  reduced
                    ? undefined
                    : { opacity: 0, x: direction * -18 }
                }
                transition={{
                  duration: reduced ? 0 : 0.24,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Moment
                  index={current}
                  scene={moments[current]}
                  t={t}
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <div
            className="day-progress"
            role="group"
            aria-label={t(dayText.story)}
          >
            <div className="progress-sky">
              <Sun size={16} aria-hidden="true" />
              <div
                className="day-markers"
                role="group"
                aria-label={t(dayText.chooseMoment)}
              >
                <span className="day-markers-track" aria-hidden="true">
                  <i />
                </span>
                {moments.map((scene, i) => (
                  <button
                    key={i}
                    type="button"
                    className={'day-marker' + (current === i ? ' is-active' : '')}
                    aria-pressed={current === i}
                    aria-label={`${t(scene.time)} · ${t(scene.title)}`}
                    title={t(scene.time)}
                    onClick={() => goTo(i)}
                  >
                    <span className="day-marker-dot" aria-hidden="true" />
                    <span className="day-marker-time">{t(scene.time)}</span>
                  </button>
                ))}
              </div>
              <Moon size={14} aria-hidden="true" />
            </div>
            <span className="day-counter" aria-live="polite">
              {stepLabel}
            </span>
            <div className="day-paging">
              <button
                type="button"
                disabled={current === 0}
                aria-label={t(dayText.prev)}
                title={t(dayText.prev)}
                onClick={() => goTo(current - 1)}
              >
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={current === last}
                aria-label={t(dayText.next)}
                title={t(dayText.next)}
                onClick={() => goTo(current + 1)}
              >
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

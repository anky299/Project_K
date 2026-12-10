import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUp, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react'
import { site } from '../content/site'
import { useLang } from '../utils/lang'
import { useReducedMotion } from '../utils/motion'
import { useTier } from '../utils/tier'
import { waLink } from '../utils/whatsapp'
import { Diya } from './Art'
import BrandLockup from './BrandLockup'
import { Language, Wa, WAIcon } from './Common'
import useNearScene from './useNearScene'

const LETTERS = [...'Yogsala']
const TRAIL_COUNT = 6

function threadPath(sway = 0) {
  return `M 16 218 C 165 ${196 + sway}, 260 ${72 - sway}, 410 ${122 + sway * 0.7} S 640 ${186 - sway}, 810 ${112 + sway * 0.8} S 1050 ${192 + sway}, 1184 228`
}

export default function Footer() {
  const { t, s, lang } = useLang()
  const reduced = useReducedMotion()
  const { isLite } = useTier()
  const footerRef = useRef(null)
  const wmRef = useRef(null)
  const backPathRef = useRef(null)
  const backGlowRef = useRef(null)
  const frontPathRef = useRef(null)
  const frontGlowRef = useRef(null)
  const frontDashRef = useRef(null)
  const emberRef = useRef(null)
  const trailRefs = useRef([])
  const letterRefs = useRef([])
  const quickPassRef = useRef(null)

  const [clips, setClips] = useState([])
  const [wide, setWide] = useState(
    () => typeof window !== 'undefined' && matchMedia('(min-width:768px)').matches,
  )
  const [hidden, setHidden] = useState(false)
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [error, setError] = useState(false)
  const [sent, setSent] = useState(false)
  const nameInput = useRef(null)
  const sentTimer = useRef(null)

  const foot = useNearScene(footerRef)
  const running = foot.active && !hidden && !reduced && !isLite

  useEffect(() => {
    const mq = matchMedia('(min-width:768px)')
    const syncW = () => setWide(mq.matches)
    const syncV = () => setHidden(document.hidden)
    syncV()
    mq.addEventListener('change', syncW)
    document.addEventListener('visibilitychange', syncV)
    return () => {
      clearTimeout(sentTimer.current)
      mq.removeEventListener('change', syncW)
      document.removeEventListener('visibilitychange', syncV)
    }
  }, [])

  // Measure alternating letter boxes ("Y", "g", "a", "a") for front-layer weave clips
  useLayoutEffect(() => {
    const measure = () => {
      const box = wmRef.current?.getBoundingClientRect()
      if (!box || !box.width || !box.height) return
      const rects = letterRefs.current
        .map((el, i) => {
          if (!el || i % 2 !== 0) return null
          const r = el.getBoundingClientRect()
          return {
            x: ((r.left - box.left) / box.width) * 1200,
            w: (r.width / box.width) * 1200,
          }
        })
        .filter(Boolean)
      setClips(rects)
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (wmRef.current) ro.observe(wmRef.current)
    document.fonts?.ready.then(measure)
    return () => ro.disconnect()
  }, [])

  // Parallax reveal on scroll
  useLayoutEffect(() => {
    if (reduced || !wmRef.current || !footerRef.current) return
    let ctx
    let alive = true
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, st]) => {
      if (!alive || !wmRef.current || !footerRef.current) return
      const gsap = g.gsap
      gsap.registerPlugin(st.ScrollTrigger)
      ctx = gsap.context(() => {
        gsap.fromTo(
          wmRef.current,
          { y: 40, opacity: 0.35 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 95%',
              end: 'top 40%',
              scrub: true,
            },
          },
        )
      }, footerRef)
    })
    return () => {
      alive = false
      ctx?.revert()
    }
  }, [reduced])

  // Living thread sway, silk dash flow, ember + 6-point comet trail, and letter light-up
  useEffect(() => {
    const d0 = threadPath(0)
    ;[backPathRef, backGlowRef, frontPathRef, frontGlowRef, frontDashRef].forEach(
      (r) => r.current?.setAttribute('d', d0),
    )
    if (!running) return

    let frame = 0
    const start = performance.now()
    const litUntil = new Array(LETTERS.length).fill(0)

    const tick = (now) => {
      const elapsed = now - start
      const sway = wide ? Math.sin((elapsed / 7000) * Math.PI * 2) * 6 : 0
      const d = sway ? threadPath(sway) : d0

      if (sway) {
        backPathRef.current?.setAttribute('d', d)
        backGlowRef.current?.setAttribute('d', d)
        frontPathRef.current?.setAttribute('d', d)
        frontGlowRef.current?.setAttribute('d', d)
        frontDashRef.current?.setAttribute('d', d)
      }

      const path = backPathRef.current
      if (path) {
        const len = path.getTotalLength()
        let progress = (elapsed % 9000) / 9000
        if (quickPassRef.current !== null) {
          const qp = (now - quickPassRef.current) / 1600
          if (qp < 1) progress = qp
          else quickPassRef.current = null
        }

        const pt = path.getPointAtLength(progress * len)
        emberRef.current?.setAttribute(
          'transform',
          `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`,
        )

        for (let k = 0; k < TRAIL_COUNT; k++) {
          const tp = Math.max(0, progress - (k + 1) * 0.012)
          const tpt = path.getPointAtLength(tp * len)
          const node = trailRefs.current[k]
          if (node) {
            node.setAttribute('cx', tpt.x.toFixed(1))
            node.setAttribute('cy', tpt.y.toFixed(1))
            node.setAttribute(
              'opacity',
              progress < 0.03 ? '0' : ((1 - k / TRAIL_COUNT) * 0.55).toFixed(2),
            )
          }
        }

        const box = wmRef.current?.getBoundingClientRect()
        if (box && box.width) {
          const emberPx = (pt.x / 1200) * box.width + box.left
          letterRefs.current.forEach((el, idx) => {
            if (!el) return
            const lr = el.getBoundingClientRect()
            const center = lr.left + lr.width * 0.5
            if (Math.abs(emberPx - center) < lr.width * 0.45) {
              litUntil[idx] = now + 1200
            }
            const rem = Math.max(0, litUntil[idx] - now) / 1200
            el.style.setProperty(
              '--lit',
              (rem > 0 ? Math.sin(rem * Math.PI * 0.5) : 0).toFixed(3),
            )
          })
        }
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [running, wide])

  const medallions = [
    ['instagram', Instagram, site.instagram],
    ['youtube', Youtube, site.youtube],
    ['phone', Phone, 'tel:' + site.phone],
    ['email', Mail, 'mailto:' + site.email],
    ['location', MapPin, site.maps],
  ]

  const chips = [site.intentions[0], site.intentions[1], site.intentions[3]]

  const handleSend = (e) => {
    e.preventDefault()
    if (!name.trim()) {
      setError(true)
      nameInput.current?.focus()
      return
    }
    setError(false)
    setSent(true)
    if (!reduced) quickPassRef.current = performance.now()
    window.open(
      waLink('intention', { name, intention: text }, lang),
      '_blank',
      'noopener,noreferrer',
    )
    clearTimeout(sentTimer.current)
    sentTimer.current = setTimeout(() => setSent(false), 2400)
  }

  return (
    <div className="last-afterglow" ref={footerRef} data-running={running}>
      <div className="footer-stage">
        {!reduced && (
          <div className="footer-flies" aria-hidden="true">
            {Array.from({ length: wide ? 8 : 4 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: 8 + ((i * 12) % 86) + '%',
                  top: 16 + ((i * 19) % 68) + '%',
                  animationDelay: -i * 0.9 + 's',
                }}
              />
            ))}
          </div>
        )}

        <div className="footer-wordmark-wrap" ref={wmRef} aria-hidden="true">
          <svg
            className="footer-thread footer-thread-back"
            viewBox="0 0 1200 260"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="afterglow-thread" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F5A623" />
                <stop offset="55%" stopColor="#F5A623" />
                <stop offset="100%" stopColor="#E8A0A8" />
              </linearGradient>
            </defs>
            <path
              ref={backGlowRef}
              d={threadPath(0)}
              fill="none"
              stroke="url(#afterglow-thread)"
              strokeWidth="9"
              strokeLinecap="round"
              opacity="0.22"
            />
            <path
              ref={backPathRef}
              d={threadPath(0)}
              fill="none"
              stroke="url(#afterglow-thread)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          <div className="final-wordmark">
            {LETTERS.map((ch, i) => (
              <span
                key={i}
                ref={(el) => (letterRefs.current[i] = el)}
                className="wm-letter"
                data-ch={ch}
              >
                {ch}
              </span>
            ))}
          </div>

          <svg
            className="footer-thread footer-thread-front"
            viewBox="0 0 1200 260"
            preserveAspectRatio="none"
          >
            <defs>
              <clipPath id="weave-front-clip">
                {clips.map((c, idx) => (
                  <rect key={idx} x={c.x} y="0" width={c.w} height="260" />
                ))}
              </clipPath>
            </defs>
            <g clipPath="url(#weave-front-clip)">
              <path
                ref={frontGlowRef}
                d={threadPath(0)}
                fill="none"
                stroke="url(#afterglow-thread)"
                strokeWidth="9"
                strokeLinecap="round"
                opacity="0.22"
              />
              <path
                ref={frontPathRef}
                d={threadPath(0)}
                fill="none"
                stroke="url(#afterglow-thread)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                ref={frontDashRef}
                className="thread-silk-dash"
                d={threadPath(0)}
                fill="none"
                stroke="#FFF1D6"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="22 36"
                opacity="0.65"
              />
            </g>

            {!reduced && (
              <g className="thread-ember-layer">
                {Array.from({ length: TRAIL_COUNT }, (_, k) => (
                  <circle
                    key={k}
                    ref={(el) => (trailRefs.current[k] = el)}
                    r={Math.max(1.2, 3.8 - k * 0.45)}
                    fill="#E8A0A8"
                    opacity="0"
                  />
                ))}
                <g ref={emberRef} transform="translate(16 218)">
                  <circle r="10" fill="#E8A0A8" opacity="0.35" />
                  <circle r="4.5" fill="#F5A623" />
                  <circle r="2" fill="#FFF1D6" />
                </g>
              </g>
            )}
          </svg>
        </div>

        {/* Zone 2: Compact Say Hello row */}
        <div className="say-hello" data-sent={sent}>
          <div className="say-hello-top">
            <div className="say-wa-wrap">
              <Wa className="say-wa-btn" type="contact" />
              <small>{s('fastestReply')}</small>
            </div>
            <div className="say-medallions">
              {medallions.map(([key, Icon, href]) => (
                <a
                  key={key}
                  href={href}
                  target={href.startsWith('https') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={s(key)}
                  className="medallion-item"
                >
                  <span className="social-medallion">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="medallion-caption">{s(key)}</span>
                </a>
              ))}
            </div>
          </div>

          <form className="say-form" noValidate onSubmit={handleSend}>
            <div className="say-chips">
              {chips.map((chip) => (
                <button
                  type="button"
                  key={chip.en}
                  aria-pressed={text === t(chip)}
                  onClick={() => setText(t(chip))}
                >
                  {t(chip)}
                </button>
              ))}
            </div>
            <div className="say-fields">
              <label className="ink-field">
                <input
                  ref={nameInput}
                  placeholder=" "
                  value={name}
                  autoComplete="given-name"
                  maxLength="80"
                  required
                  aria-invalid={error}
                  aria-describedby="say-status"
                  onChange={(e) => {
                    setName(e.target.value)
                    setError(false)
                  }}
                />
                <span>{s('name')}</span>
              </label>
              <label className="ink-field">
                <input
                  placeholder=" "
                  maxLength="200"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                <span>{s('intentHelp')}</span>
              </label>
              <button className="say-submit" type="submit">
                <span className="say-diya" aria-hidden="true">
                  <Diya />
                </span>
                <span>{s('sendLight')}</span>
              </button>
            </div>
            <div className="intent-status" id="say-status" aria-live="polite">
              {error ? s('nameNeeded') : sent ? s('messageOpened') : ''}
            </div>
          </form>
        </div>

        {/* Zone 3: Plain Footer Strip */}
        <footer className="plain-footer">
          <div className="footer-body">
            <div className="footer-brand-col">
              <BrandLockup variant="footer" />
              <p className="footer-tagline">{s('footerLine')}</p>
            </div>

            <nav className="footer-links-col" aria-label={s('navTitle')}>
              {site.nav.map((n) => (
                <a
                  key={n.id}
                  href={n.id === 'programs' ? '/programs' : '#' + n.id}
                >
                  {t(n.label)}
                </a>
              ))}
            </nav>

            <div className="footer-contact-text">
              <a href={'tel:' + site.phone}>{site.phone}</a>
              <a href={'mailto:' + site.email}>{site.email}</a>
              <span>{t(site.city)} · {t(site.hours)}</span>
            </div>

            <div className="footer-right-col">
              <Language />
              <button
                type="button"
                className="footer-top-btn"
                onClick={() =>
                  window.scrollTo({
                    top: 0,
                    behavior: reduced ? 'instant' : 'smooth',
                  })
                }
              >
                <span className="top-lamp" aria-hidden="true">
                  <svg viewBox="0 0 30 18">
                    <path d="M14 18q8-6 1-10t1-8" />
                  </svg>
                  <Diya />
                </span>
                <span>{s('backTop')}</span>
                <ArrowUp size={15} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="footer-base">
            <small className="footer-copy">© {t(site.brand)}</small>
            <p className="footer-health">{t(site.disclaimer)}</p>
          </div>
        </footer>
      </div>
    </div>
  )
}

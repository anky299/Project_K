import React, {
  lazy,
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { useLang } from '../utils/lang'
import { useReducedMotion } from '../utils/motion'
import { REVEAL_CONFIG, useReveal } from '../utils/reveal'
import { site } from '../content/site'
import { headingAccents } from '../content/strings'
import { AccentWord } from './AccentWord'
import { Label, Wa } from './Common'
import Footer from './Footer'
import useNearScene from './useNearScene'

const Scene = lazy(() => import('./FinaleArt'))

const desktop = '(min-width:768px)'
const subscribe = (cb) => {
  const m = matchMedia(desktop)
  m.addEventListener('change', cb)
  return () => m.removeEventListener('change', cb)
}

export default function Finale() {
  const root = useRef(null)
  const gateRef = useRef(null)
  const { t, s, lang } = useLang()
  const reduced = useReducedMotion()
  const wide = useSyncExternalStore(
    subscribe,
    () => matchMedia(desktop).matches,
    () => false,
  )
  const { near, active } = useNearScene(gateRef)
  const [greeting, setGreeting] = useState('')
  const revealed = useReveal(gateRef, {
    margin: REVEAL_CONFIG.heading.margin,
    label: 'Sunset Gate',
  })

  useEffect(() => {
    const h = new Date().getHours()
    setGreeting(h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening')
  }, [])

  // Scroll-scrubbed sunset-to-plum transition (no pinning)
  useLayoutEffect(() => {
    if (reduced || !gateRef.current) return
    gsap.registerPlugin(ScrollTrigger)
    const el = gateRef.current
    const paint = (p) => {
      p = Math.max(0, Math.min(1, p))
      el.style.setProperty('--journey', p.toFixed(3))
      el.style.setProperty('--moon', Math.min(1, Math.max(0, (p - 0.15) * 1.4)).toFixed(3))
    }
    paint(0)
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 65%',
      end: 'bottom 35%',
      onUpdate: (v) => paint(v.progress),
      onRefresh: (v) => paint(v.progress),
    })
    return () => st.kill()
  }, [reduced])

  return (
    <section id="contact" ref={root} className="finale">
      {/* Zone 1: Sunset Gate */}
      <div
        className="last-gate"
        ref={gateRef}
        data-running={active && !reduced}
      >
        <div className="final-scenery" aria-hidden="true">
          {near && (
            <Suspense fallback={null}>
              <Scene wide={wide} reduced={reduced} />
            </Suspense>
          )}
        </div>

        <div className="wrap gate-content">
          <div className="gate-copy">
            <Label>{s('contact')}</Label>
            <h2
              className="display-heading reveal-heading"
              data-revealed={reduced || revealed}
            >
              {s('closeTitle')
                .split(' ')
                .map((word, i) => (
                  <React.Fragment key={i}>
                    <span className="reveal-word" style={{ '--w-i': i }}>
                      {word}
                    </span>{' '}
                  </React.Fragment>
                ))}
              <span className="gate-accent">
                {headingAccents.come[lang].before}
                <AccentWord
                  style="underline"
                  tone="dark"
                  drawn={reduced || revealed}
                  delay={360}
                >
                  {headingAccents.come[lang].accent}
                </AccentWord>
                {headingAccents.come[lang].after}
              </span>
            </h2>
            <p className="gate-sub">
              {greeting && s(greeting) + ' · '}
              {t(site.replyTime)}
            </p>
            <div className="final-buttons">
              <a
                href="/programs?program=free-trial"
                className="final-primary"
              >
                {s('trial')}
                <ArrowUpRight size={18} />
              </a>
              <Wa className="final-outline" type="contact" />
            </div>
          </div>
        </div>
      </div>

      {/* Zone 2 & 3: Afterglow Wordmark + Say Hello + Plain Footer Strip */}
      <Footer />
    </section>
  )
}

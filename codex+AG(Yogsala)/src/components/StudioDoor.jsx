import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Compass,
  Heart,
  MessageCircle,
  Sparkles,
  Target,
  Wind,
} from 'lucide-react'
import { programs } from '../content/programs'
import { useLang } from '../utils/lang'
import { useReducedMotion } from '../utils/motion'
import { headingAccents } from '../content/strings'
import { DisplayHeading } from './AccentWord'
import { Label, Wa } from './Common'
import { Mandala, StoryArt } from './Art'
import './studio-door.css'

const paths = [
  {
    tab: 'goal',
    titleKey: 'myGoal',
    Icon: Target,
    slugs: ['weight-loss', 'back-pain', 'stress', 'sleep', 'pcos'],
  },
  {
    tab: 'style',
    titleKey: 'myStyle',
    Icon: Wind,
    slugs: ['hatha', 'vinyasa', 'yin', 'power', 'pranayama'],
  },
  {
    tab: 'who',
    titleKey: 'myWho',
    Icon: Heart,
    slugs: ['beginners', 'womens-wellness', 'seniors', 'kids', 'prenatal'],
  },
]

const doorShowcase = [
  'weight-loss',
  'hatha',
  'vinyasa',
  'yin',
  'pranayama',
  'beginners',
]
  .map((slug) => programs.find((p) => p.slug === slug))
  .filter(Boolean)

function DoorTrim() {
  return (
    <svg
      className="studio-trim"
      viewBox="0 0 360 500"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor">
        <path strokeWidth="5" d="M8 497V189A172 172 0 0 1 352 189V497Z" />
        <path
          strokeDasharray="2 5"
          strokeWidth="3"
          d="M15 492V189A165 165 0 0 1 345 189V492Z"
        />
        <path d="M22 486V189A158 158 0 0 1 338 189V486Z" />
        {Array.from({ length: 21 }, (_, i) => (
          <path
            key={i}
            d={`M${40 + i * 14} 496V486`}
            strokeWidth="4"
            opacity=".35"
          />
        ))}
      </g>
      <g className="studio-bell" transform="translate(180 72)">
        <path d="M0-50V0" stroke="#7d4a1b" strokeWidth="2" />
        <path d="M-11 0Q0-12 11 0L15 16H-15Z" fill="#d99a3a" />
        <circle cy="19" r="3" fill="#824d1a" />
      </g>
      {[-1, 1].map((side) => (
        <g
          key={side}
          transform={side === 1 ? 'translate(360 0) scale(-1 1)' : ''}
        >
          <path
            d="M4 225Q22 95 178 16"
            fill="none"
            stroke="#3d6139"
            strokeWidth="2.4"
          />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <g
              key={i}
              transform={`translate(${24 + i * 24} ${185 - i * 27})`}
            >
              <path
                d="M0 0q-13-7-10-20 11 3 10 20"
                fill="#527b4b"
                opacity=".85"
              />
              <circle r="8.5" fill="#f7b33a" />
              <circle r="5.5" fill={i % 2 ? '#ce741b' : '#eca838'} />
              <circle r="2.7" fill="#c96e16" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  )
}

export default function StudioDoor() {
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    const update = () => setHidden(document.hidden)
    update()
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])

  const { s, t, lang } = useLang()
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const stepsRef = useRef(null)
  const [visible, show] = useState(false)
  const [stepsVisible, setStepsVisible] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => show(e.isIntersecting))
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (reduced || !stepsRef.current) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStepsVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    io.observe(stepsRef.current)
    return () => io.disconnect()
  }, [reduced])

  useEffect(() => {
    if (visible) import('./Studio')
  }, [visible])

  const magnetize = (e) => {
    if (reduced || !matchMedia('(pointer:fine)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = Math.max(-8, Math.min(8, (e.clientX - r.left - r.width / 2) * 0.16))
    const y = Math.max(-5, Math.min(5, (e.clientY - r.top - r.height / 2) * 0.18))
    e.currentTarget.style.transform = `translate(${x}px, ${y}px)`
  }
  const resetMagnet = (e) => {
    e.currentTarget.style.transform = ''
  }

  return (
    <section
      onFocus={() => import('./Studio')}
      onPointerEnter={() => import('./Studio')}
      id="programs"
      className="studio-doorway"
      ref={ref}
      data-visible={visible && !hidden}
    >
      <svg
        className="studio-threshold-thread"
        viewBox="0 0 1000 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M-10 0C70 0 0 116 270 94S620 70 755 77" />
      </svg>

      <div className="wrap studio-entry">
        <div className="studio-copy">
          <Label>{s('programsLabel')}</Label>
          <DisplayHeading parts={headingAccents.doorTitle[lang]} tone="light" />
          <p className="door-lead">{s('doorLead')}</p>
          <small className="door-count">{s('doorCount')}</small>
          <div className="actions door-actions">
            <a
              className="btn primary"
              href="/programs"
              onPointerMove={magnetize}
              onPointerLeave={resetMagnet}
            >
              {s('doorEnter')}
              <ArrowUpRight size={17} />
            </a>
            <Wa
              type="programs"
              className="btn outline door-wa"
            />
          </div>
        </div>

        <div className="door-stage">
          <Mandala className="door-mandala" aria-hidden="true" />
          <div className="door-aura" aria-hidden="true" />
          <a
            className="studio-arch"
            href="/programs"
            aria-label={s('doorEnter')}
          >
            <div className="studio-aperture" aria-hidden="true">
              <div className="studio-aperture-track">
                <div className="studio-loop">
                  {[0, 1].map((copy) => (
                    <div key={copy}>
                      {doorShowcase.map((p) => (
                        <div className="studio-glimpse" key={`${copy}-${p.id}`}>
                          <StoryArt kind={p.illustration} />
                          <span>{t(p.name)}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <i />
              <i />
            </div>
            <DoorTrim />
          </a>
        </div>

        <div className="door-paths-wrap">
          <a
            className="door-trial-pill"
            href="/programs?program=free-trial"
          >
            <Sparkles size={15} aria-hidden="true" />
            <span>{s('freeTrialPill')}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>

          <div className="door-paths">
            {paths.map(({ tab, titleKey, Icon, slugs }) => (
              <div className="door-path" key={tab}>
                <h3 className="door-path-title">
                  <Icon size={17} aria-hidden="true" />
                  <span>{s(titleKey)}</span>
                </h3>
                <div className="door-chips" data-lenis-prevent>
                  {slugs.map((slug) => {
                    const prog = programs.find((p) => p.slug === slug)
                    if (!prog) return null
                    return (
                      <a
                        key={prog.id}
                        className="door-chip"
                        href={`/programs?tab=${tab}&program=${prog.slug}`}
                      >
                        {t(prog.name)}
                      </a>
                    )
                  })}
                  <a className="door-see-all" href={`/programs?tab=${tab}`}>
                    {s('seeAll')}
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div
            ref={stepsRef}
            className="door-steps"
            data-revealed={reduced || stepsVisible}
          >
            <svg
              className="door-steps-thread"
              viewBox="0 0 900 24"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M12 12 Q 225 3, 450 12 T 888 12"
                pathLength="1"
              />
            </svg>
            {[
              [Compass, 'stepChoose'],
              [Clock3, 'stepTime'],
              [MessageCircle, 'stepConfirm'],
            ].map(([Icon, key], i) => (
              <div
                className="door-step"
                key={key}
                style={{ '--step-i': i }}
              >
                <span className="door-step-num" aria-hidden="true">
                  {i + 1}
                </span>
                <Icon size={17} aria-hidden="true" />
                <span>{s(key)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

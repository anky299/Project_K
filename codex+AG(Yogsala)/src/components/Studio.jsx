import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Volume2,
  VolumeX,
  Leaf,
  Heart,
  Sun,
  Menu,
  Moon,
  TreePine,
  Flower2,
  Orbit,
  Wind,
  Sparkles,
} from 'lucide-react'
import { programs, quiz } from '../content/programs'
import { site } from '../content/site'
import { seo } from '../content/seo'
import { useLang } from '../utils/lang'
import { headingAccents } from '../content/strings'
import { DisplayHeading } from './AccentWord'
import { useReducedMotion } from '../utils/motion'
import { useTier } from '../utils/tier'
import { Language, Wa, WAIcon } from './Common'
import { Lotus } from './Art'
import { ScenePrint } from './DayIllustrations'
import Picker from './Picker'
import Dialog from './Dialog'
import './studio.css'
const portals = [
  ['goal', 'myGoal', 'goalLead', 'sunrise', 0],
  ['style', 'myStyle', 'styleLead', 'calm', 2],
  ['who', 'myWho', 'whoLead', 'bloom', 3],
]
const category = (k) => (k === 'who' ? 'audience' : k)
const matches = (p, k) => p.tabs.includes(category(k))
const art = { sun: 0, desk: 1, leaf: 2, lotus: 2, moon: 4, twist: 3 }
const motifs = {
  sunrise: Sun,
  earth: TreePine,
  calm: Wind,
  night: Moon,
  bloom: Flower2,
  play: Sparkles,
  dawn: Orbit,
}
const benefit = { sun: Sun, leaf: Leaf, heart: Heart }
function Print({ index }) {
  return (
    <div className="studio-print">
      <ScenePrint index={index} />
    </div>
  )
}
function Atmosphere({ mood, reduced }) {
  const Icon = motifs[mood]
  const { isLite } = useTier()
  const [small, setSmall] = useState(
    () => typeof window !== 'undefined' && innerWidth < 768,
  )
  useEffect(() => {
    const mq = matchMedia('(max-width:767px)'),
      sync = () => setSmall(mq.matches)
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  return (
    <motion.div
      aria-hidden="true"
      className={'studio-sky mood-' + mood}
      initial={{ opacity: reduced ? 1 : 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.6 }}
    >
      <Icon className="studio-motif" />
      <svg
        className="studio-waves"
        viewBox="0 0 800 330"
        preserveAspectRatio="none"
      >
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            transform={'translate(0,' + i * 37 + ')'}
            d="M-80 125Q130 13 365 152T880 102V350H-80Z"
          />
        ))}
      </svg>
      {!reduced && !isLite &&
        Array.from({ length: small ? 7 : 16 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 37) % 98) + '%',
              top: ((i * 23) % 90) + '%',
              animationDelay: -i + 's',
            }}
          />
        ))}
    </motion.div>
  )
}
function Guide({ close, select }) {
  const { s, t } = useLang(),
    [answers, set] = useState([]),
    q = quiz[answers.length],
    heading = useRef()
  useEffect(() => heading.current?.focus(), [answers.length])
  const ranked =
    answers.length === 3
      ? quiz[0].options
          .find((o) => o[0] === answers[0])[2]
          .map((id) => programs.find((p) => p.id === id))
          .filter((p) => p.mode === 'both' || p.mode === answers[2])
          .sort(
            (a, b) =>
              Number(b.level === answers[1]) - Number(a.level === answers[1]),
          )
          .slice(0, 3)
      : []
  return (
    <Dialog className="studio-guide" close={close} title={s('quiz')}>
      <p className="eyebrow">
        {s('quiz')} · {Math.min(3, answers.length + 1)} / 3
      </p>
      <progress max="3" value={answers.length + 1} />
      <h2 className="display-heading" ref={heading} tabIndex="-1">
        {q ? t(q.q) : s('matches')}
      </h2>
      <div className="guide-options">
        {q
          ? q.options.map(([id, label]) => (
              <button key={id} onClick={() => set([...answers, id])}>
                {t(label)} <ArrowRight />
              </button>
            ))
          : ranked.map((p) => (
              <button
                key={p.id}
                className={'result-arch mood-' + p.mood}
                onClick={() => select(p)}
              >
                <Print index={art[p.illustration]} />
                <b>{t(p.name)}</b>
                <span>{t(p.shortWhy)}</span>
              </button>
            ))}
      </div>
      {answers.length > 0 && (
        <button className="text-btn" onClick={() => set([])}>
          {s('startOver')}
        </button>
      )}
    </Dialog>
  )
}
export default function Studio({ back }) {
  const { s, t, lang } = useLang(),
    loc = useLocation(),
    nav = useNavigate(),
    reduced = useReducedMotion()
  const [filters, setFilters] = useState([]),
    [overlay, setOverlay] = useState(''),
    [sound, setSound] = useState(false),
    [hidden, setHidden] = useState(
      () => typeof document !== 'undefined' && document.hidden,
    ),
    [intro] = useState(
      () =>
        typeof window !== 'undefined' &&
        !sessionStorage.getItem('studio-entered'),
    )
  const [entering, setEntering] = useState('')
  const portalTimer = useRef()
  useEffect(() => () => clearTimeout(portalTimer.current), [])
  const audio = useRef(),
    heading = useRef(),
    index = useRef(),
    wheel = useRef(0),
    stage = useRef()
  const query = new URLSearchParams(loc.search),
    id = query.get('program'),
    requested = programs.find((p) => p.slug === id || p.id === id)
  const tab = portals.some(([k]) => k === query.get('tab'))
    ? query.get('tab')
    : requested
      ? portals.find(([k]) => matches(requested, k))[0]
      : null
  const list = programs.filter(
    (p) =>
      matches(p, tab) &&
      filters.every(
        (f) =>
          f === p.level ||
          p.mode === f ||
          p.format === f ||
          (p.mode === 'both' && ['online', 'offline'].includes(f)) ||
          (p.format === 'both' && ['group', 'one'].includes(f)),
      ),
  )
  const p = list.includes(requested) ? requested : list[0],
    pos = list.indexOf(p)
  const browse = (key, program) => {
    const q = new URLSearchParams()
    if (key) q.set('tab', key)
    if (program) q.set('program', program.slug)
    nav(
      { pathname: '/programs', search: q.toString() },
      { replace: true, state: loc.state },
    )
  }
  const select = (item, key = tab) => {
    browse(
      key && matches(item, key)
        ? key
        : portals.find(([k]) => matches(item, k))[0],
      item,
    )
    setOverlay('')
  }
  const move = (i) => {
    if (list[i]) select(list[i])
  }
  useEffect(() => {
    sessionStorage.setItem('studio-entered', '1')
    const vis = () => {
      setHidden(document.hidden)
      if (document.hidden) {
        audio.current?.pause()
        setSound(false)
      }
    }
    document.addEventListener('visibilitychange', vis)
    return () => {
      document.removeEventListener('visibilitychange', vis)
      audio.current?.pause()
    }
  }, [])
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    heading.current?.focus({ preventScroll: true })
    stage.current?.scrollTo(0, 0)
    index.current
      ?.querySelector('[aria-selected=true]')
      ?.scrollIntoView({ block: 'nearest' })
  }, [p?.id, tab])
  useEffect(() => {
    if (tab && p && requested !== p) browse(tab, p)
  }, [tab, p?.id, requested?.id])
  useEffect(() => {
    const title = (p ? t(p.name) : s('studio')) + ' | ' + t(site.brand)
    document.title = title
    const entries = [
      ['meta[name=description]', p ? t(p.description) : s('goalLead')],
      ['meta[property="og:title"]', title],
      [
        'meta[property="og:description"]',
        p ? t(p.description) : s('styleLead'),
      ],
    ]
    const old = entries.map(([sel, val]) => {
      const node = document.querySelector(sel)
      const prev = node?.content
      if (node) node.content = val
      return [node, prev]
    })
    return () => {
      old.forEach(([node, v]) => {
        if (node) node.content = v
      })
      document.title = seo.title[lang]
    }
  }, [lang, p?.id])
  const key = (e) => {
    if (!tab || overlay || e.altKey) return
    const i = {
      ArrowUp: pos - 1,
      ArrowLeft: pos - 1,
      ArrowDown: pos + 1,
      ArrowRight: pos + 1,
      Home: 0,
      End: list.length - 1,
    }[e.key]
    if (i != null) {
      e.preventDefault()
      move(i)
    }
  }
  const switchTab = (k) => {
    setFilters([])
    browse(
      k,
      programs.find((item) => matches(item, k)),
    )
  }
  const idx = (
    <>
      <div className="studio-filters">
        {['online', 'offline', 'beginner', 'one', 'group'].map((f) => (
          <button
            key={f}
            aria-pressed={filters.includes(f)}
            onClick={() =>
              setFilters(
                filters.includes(f)
                  ? filters.filter((x) => x !== f)
                  : [...filters, f],
              )
            }
          >
            {s(f)}
          </button>
        ))}
      </div>
      <small>
        {list.length} {s('ways')}
      </small>
      <div
        className="studio-index-list"
        ref={index}
        role="listbox"
        aria-label={s('classList')}
        onWheel={(e) => {
          if (Math.abs(e.deltaY) > 8 && Date.now() - wheel.current > 220) {
            wheel.current = Date.now()
            move(pos + Math.sign(e.deltaY))
          }
        }}
      >
        {list.map((item, i) => (
          <motion.button
            layout={!reduced}
            data-trial={item.id === 'trial'}
            role="option"
            aria-selected={item === p}
            key={item.id}
            onClick={() => select(item)}
          >
            <span>
              {item === p ? <Lotus /> : String(i + 1).padStart(2, '0')}
            </span>
            <div>
              {t(item.name)}
              <small>
                {s(item.level)} · {s(item.mode)}
              </small>
            </div>
          </motion.button>
        ))}
      </div>
    </>
  )
  const magnet = (e) => {
    if (reduced || innerWidth < 1024 || e.pointerType === 'touch') return
    const a = e.target.closest('.magnetic')
    if (a) {
      const r = a.getBoundingClientRect()
      a.style.translate =
        (e.clientX - r.left - r.width / 2) * 0.06 +
        'px ' +
        (e.clientY - r.top - r.height / 2) * 0.12 +
        'px'
    }
  }
  return (
    <main
      onPointerMove={magnet}
      onPointerOut={(e) => {
        const a = e.target.closest('.magnetic')
        if (a) a.style.translate = ''
      }}
      className={'studio-view ' + (hidden ? 'studio-paused' : '')}
      onKeyDown={key}
    >
      <div className="studio-bar">
        <button onClick={back}>
          <ArrowLeft />
          {s('homeBack')}
        </button>
        <span className="studio-logo">
          <Lotus />
          {s('studio')}
        </span>
        <Language />
        <button
          aria-label={s(sound ? 'soundOff' : 'soundOn')}
          aria-pressed={sound}
          onClick={async () => {
            if (!audio.current) {
              audio.current = new Audio(site.audio)
              audio.current.loop = true
            }
            if (sound) audio.current.pause()
            else
              try {
                await audio.current.play()
              } catch {
                return
              }
            setSound(!sound)
          }}
        >
          {sound ? <Volume2 /> : <VolumeX />}
        </button>
        <Wa type="programs" className="bar-wa" label={s('wa')}>
          <WAIcon />
        </Wa>
      </div>
      {!tab ? (
        <div className={'studio-welcome ' + (intro ? 'first-visit' : '')}>
          <p className="eyebrow">{s('studio')}</p>
          <DisplayHeading
            as="h1"
            headingRef={heading}
            tabIndex="-1"
            parts={headingAccents.studioWelcome[lang]}
            tone="light"
          />
          <div className="portal-row">
            {portals.map(([k, title, desc, mood, a], i) => (
              <motion.button
                key={k}
                whileTap={reduced ? {} : { scale: 1.04 }}
                data-enter={
                  entering ? (entering === k ? 'chosen' : 'away') : undefined
                }
                className={'studio-portal mood-' + mood}
                onClick={() => {
                  if (entering) return
                  if (reduced) {
                    switchTab(k)
                    return
                  }
                  setEntering(k)
                  portalTimer.current = setTimeout(() => {
                    switchTab(k)
                    setEntering('')
                  }, 260)
                }}
              >
                <Print index={a} />
                <small>
                  {programs.filter((p) => matches(p, k)).length} {s('ways')}
                </small>
                <h2>{s(title)}</h2>
                <p>{s(desc)}</p>
                <ArrowUpRight />
              </motion.button>
            ))}
          </div>
          <button
            className="studio-guide-link"
            onClick={() => setOverlay('quiz')}
          >
            {s('helpPick')} <ArrowRight />
          </button>
        </div>
      ) : (
        <>
          <nav className="studio-switch">
            <button
              onClick={() => {
                setFilters([])
                browse(null)
              }}
            >
              ← {s('studio')}
            </button>
            {portals.map(([k, title]) => (
              <button
                key={k}
                aria-pressed={k === tab}
                onClick={() => switchTab(k)}
              >
                {s(title)}
              </button>
            ))}
          </nav>
          <div className="studio-work">
            <aside className="studio-index" data-lenis-prevent>{idx}</aside>
            {p ? (
              <article
                data-trial={p.id === 'trial'}
                className={'studio-stage mood-' + p.mood}
                aria-live="polite"
                data-lenis-prevent
              >
                <AnimatePresence initial={false}>
                  <Atmosphere key={p.mood} mood={p.mood} reduced={reduced} />
                </AnimatePresence>
                <motion.div
                  className="studio-reading"
                  ref={stage}
                  drag={innerWidth < 768 ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={reduced ? 0 : 0.08}
                  onDragEnd={(_, v) => {
                    if (Math.abs(v.offset.x) > 40)
                      move(pos - Math.sign(v.offset.x))
                  }}
                >
                  <div className="studio-pager">
                    <button
                      aria-label={s('previous')}
                      disabled={!pos}
                      onClick={() => move(pos - 1)}
                    >
                      <ArrowLeft />
                    </button>
                    <span>
                      {pos + 1} / {list.length}
                    </span>
                    <div className="studio-track" aria-hidden="true">
                      {list.map((o, i) => (
                        <i key={o.id} className={i === pos ? 'lit' : ''} />
                      ))}
                    </div>
                    <button
                      aria-label={s('next')}
                      disabled={pos === list.length - 1}
                      onClick={() => move(pos + 1)}
                    >
                      <ArrowRight />
                    </button>
                  </div>
                  <motion.div
                    key={p.id}
                    initial={reduced ? false : { opacity: 0.25, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="studio-feature"
                  >
                    <div>
                      <small>{s(portals.find(([k]) => k === tab)[1])}</small>
                      <h1 className="display-heading" ref={heading} tabIndex="-1">
                        {t(p.name)}
                      </h1>
                      <p className="studio-tagline">
                        {p.id === 'trial' ? s('closeTitle') : t(p.tagline)}
                      </p>
                    </div>
                    <Print
                      index={p.mood === 'night' ? 4 : art[p.illustration]}
                    />
                  </motion.div>
                  <div className="studio-details">
                    <p>{t(p.description)}</p>
                    <ul>
                      {p.benefits.map((v, i) => {
                        const Icon = benefit[p.benefitIcons[i % 3]]
                        return (
                          <li key={i}>
                            <Icon />
                            {t(v)}
                          </li>
                        )
                      })}
                    </ul>
                    <div className="studio-tags">
                      {[
                        s(p.level),
                        s(p.mode),
                        s(p.format === 'both' ? 'bothFormats' : p.format),
                        p.duration + ' ' + s('minute'),
                      ].map((x) => (
                        <span key={x}>{x}</span>
                      ))}
                    </div>
                    <p>
                      {p.sessionsPerWeek} {s('week')}
                    </p>
                    <p className="studio-care">
                      {t(p.precautions)}{' '}
                      {[
                        'back-pain',
                        'prenatal',
                        'postnatal',
                        'pcos',
                        'seniors',
                      ].includes(p.slug) && t(site.disclaimer)}
                    </p>
                    {p.stageNote && <p className="hand">{t(p.stageNote)}</p>}
                  </div>
                </motion.div>
                <div className="studio-actions">
                  <button
                    className="mobile-index"
                    onClick={() => setOverlay('index')}
                  >
                    <Menu />
                    {s('classList')}
                  </button>
                  <button
                    className="btn primary magnetic"
                    onClick={() => setOverlay('booking')}
                  >
                    {s(p.id === 'trial' ? 'freeBook' : 'chooseTime')}{' '}
                    <ArrowUpRight size={17} />
                  </button>
                  <Wa
                    type="chat_program"
                    data={{ program: t(p.name) }}
                    className="studio-chat magnetic"
                  >
                    <WAIcon />
                    {s('chatFirst')}
                  </Wa>
                </div>
              </article>
            ) : (
              <div className="studio-empty">
                <p>{s('empty')}</p>
                <button onClick={() => setFilters([])}>{s('all')}</button>
              </div>
            )}
          </div>
        </>
      )}
      <Wa className="floating-wa" type="programs" label={s('wa')}>
        <WAIcon size={24} />
      </Wa>
      {overlay === 'quiz' && (
        <Guide
          close={() => setOverlay('')}
          select={(item) => {
            setFilters([])
            select(item)
          }}
        />
      )}
      {overlay === 'booking' && p && (
        <Picker p={p} close={() => setOverlay('')} />
      )}
      {overlay === 'index' && (
        <Dialog
          className="studio-index-sheet"
          title={s('classList')}
          close={() => setOverlay('')}
        >
          <h3>{s('classList')}</h3>
          {idx}
        </Dialog>
      )}
    </main>
  )
}

import React, {
  lazy,
  Suspense,
  useLayoutEffect,
  useEffect,
  useRef,
  useState,
} from 'react'
import { motion } from 'framer-motion'
import {
  Sprout,
  HeartPulse,
  Clock,
  Leaf,
  MessageCircle,
  Trash2,
  CheckCheck,
} from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { faqs } from '../content/faqs'
import { site } from '../content/site'
import { useLang } from '../utils/lang'
import { headingAccents } from '../content/strings'
import { DisplayHeading } from './AccentWord'
import { useReducedMotion } from '../utils/motion'
import { Label, Wa } from './Common'
import { Salutation } from './DayIllustrations'
import useNearScene from './useNearScene'
import useSectionAnchor from './useSectionAnchor'
const Art = lazy(() => import('./CourtyardArt')),
  topics = {
    all: MessageCircle,
    start: Sprout,
    health: HeartPulse,
    classes: Clock,
    wellness: Leaf,
  }
function Dots({ label }) {
  return (
    <span className="chat-typing" role="status" aria-label={label}>
      {[0, 1, 2].map((i) => (
        <i
          key={i}
          aria-hidden="true"
          style={{ animationDelay: i * 0.14 + 's' }}
        />
      ))}
    </span>
  )
}
export default function Courtyard() {
  useSectionAnchor()
  const { t, s, lang } = useLang(),
    reduced = useReducedMotion(),
    root = useRef(),
    thread = useRef(),
    row = useRef(),
    { active, near } = useNearScene(root)
  const [topic, setTopic] = useState('all'),
    [history, setHistory] = useState([]),
    [pending, setPending] = useState(null),
    [hello, setHello] = useState(0)
  const available = faqs.filter(
    (f) =>
      (topic === 'all' || topic === f.topic) &&
      !history.includes(f) &&
      pending !== f,
  )
  useLayoutEffect(() => {
    if (reduced) return
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(
      () =>
        gsap.fromTo(
          '.court-dusk',
          { opacity: 0 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: root.current,
              start: 'top 65%',
              end: 'bottom 60%',
              scrub: true,
            },
          },
        ),
      root,
    )
    return () => ctx.revert()
  }, [reduced])
  useEffect(() => {
    if (!active || hello === 2) return
    const id = setTimeout(
      () => setHello((h) => Math.min(2, h + 1)),
      reduced ? 0 : 470,
    )
    return () => clearTimeout(id)
  }, [active, hello, reduced])
  useEffect(() => {
    if (!pending) return
    const finish = () => {
      setHistory((h) => (h.includes(pending) ? h : [...h, pending]))
      setPending(null)
    }
    // Store the reply immediately when the visual typing sequence is skipped.
    if (!active || reduced) {
      finish()
      return
    }
    const id = setTimeout(finish, 900)
    return () => clearTimeout(id)
  }, [pending, active, reduced])
  useEffect(() => {
    thread.current?.scrollTo({
      top: thread.current.scrollHeight,
      behavior: reduced ? 'instant' : 'smooth',
    })
  }, [hello, pending, history, lang, reduced])
  const send = (f) => {
    if (pending) return
    setHello(2)
    setPending(f)
    row.current?.focus({ preventScroll: true })
  }
  const avatar = (
    <img src="/images/khusi-avatar.jpg" alt="" width="56" height="56" />
  )
  return (
    <section className="court" id="faq" ref={root} data-running={active}>
      <div className="court-dusk" aria-hidden="true" />
      {near && (
        <Suspense fallback={null}>
          <Art reduced={reduced} />
        </Suspense>
      )}
      <div className="court-wrap">
        <div className="court-editorial">
          <Label>{s('faqLabel')}</Label>
          <DisplayHeading parts={headingAccents.faq[lang]} tone="light" />
          <p>{s('chatIntro')}</p>
          <div className="court-presence">
            {avatar}
            <div>
              <span>{s('askAnything')}</span>
              <small>{t(site.replyTime)}</small>
            </div>
          </div>
          <div className="court-topics">
            {Object.entries(topics).map(([k, Icon]) => (
              <button
                key={k}
                aria-pressed={topic === k}
                onClick={() => setTopic(k)}
              >
                <Icon />
                {s(k === 'start' ? 'faqStart' : k)}
              </button>
            ))}
          </div>
          <div className="court-echo" aria-hidden="true">
            {['?', '…', '?'].map((x, i) => (
              <span key={i}>{x}</span>
            ))}
          </div>
        </div>
        <div className="court-phone">
          <div className="court-head">
            {avatar}
            <div>
              <b>{s('teacherName')}</b>
              <small>{s('presence')}</small>
            </div>
            <button
              aria-label={s('clear')}
              title={s('clear')}
              onClick={() => {
                setHistory([])
                setPending(null)
                setHello(2)
                setTopic('all')
              }}
            >
              <Trash2 size={19} />
            </button>
          </div>
          <div
            className="court-thread-log"
            ref={thread}
            aria-live="polite"
            role="log"
            data-lenis-prevent
          >
            <div className="court-bubble">
              {hello || !active ? s('namaste') : <Dots label={s('typing')} />}
            </div>
            {hello >= 2 && (
              <div className="court-bubble">{s('pickQuestion')}</div>
            )}
            {[...history, ...(pending ? [pending] : [])].map((f, i) => (
              <React.Fragment key={f.q.en}>
                <div className="court-bubble sent">
                  {t(f.q)}
                  <small>
                    17:{String(30 + i).padStart(2, '0')}{' '}
                    <CheckCheck
                      size={15}
                      color={pending === f ? '#ddd' : '#ffd578'}
                    />
                  </small>
                </div>
                <div className="court-bubble">
                  {pending === f ? (
                    <Dots label={s('typing')} />
                  ) : (
                    <>
                      {t(f.a)}
                      {f.illustration && (
                        <svg
                          className="chat-pose"
                          viewBox="20 0 180 190"
                          aria-hidden="true"
                        >
                          <path d="M22 182h165" stroke="#a17644" />
                          <Salutation
                            index={f.illustration === 'sun' ? 1 : 3}
                          />
                        </svg>
                      )}
                    </>
                  )}
                </div>
              </React.Fragment>
            ))}
            {history.length >= 3 && (
              <div className="court-bubble">
                {s('another')}
                <Wa
                  className="court-wa"
                  type="faq"
                  data={{ question: t(history.at(-1).q) }}
                >
                  {s('askWA')} ↗
                </Wa>
              </div>
            )}
          </div>
          <div
            className="court-chips"
            role="group"
            aria-label={s('faqLabel')}
            ref={row}
            tabIndex="0"
            data-lenis-prevent
          >
            {available.map((f) => (
              <motion.button
                layout={!reduced}
                key={f.q.en}
                aria-disabled={!!pending}
                onClick={() => send(f)}
              >
                {t(f.q)} ↗
              </motion.button>
            ))}
            {!available.length && (
              <button
                onClick={() => {
                  setTopic('all')
                  if (history.length === 10) setHistory([])
                }}
              >
                {s(history.length === 10 ? 'clear' : 'moreTopics')}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

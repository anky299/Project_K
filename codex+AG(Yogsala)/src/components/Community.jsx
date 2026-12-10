import React, { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Pause, Play, Star, Trash2 } from 'lucide-react'
import { useReducedMotion } from '../utils/motion'
import { faqs } from '../content/faqs'
import { gallery } from '../content/gallery'
import { testimonials } from '../content/testimonials'
import { useLang } from '../utils/lang'
import { waLink } from '../utils/whatsapp'
import Dialog from './Dialog'
import { Lotus } from './Art'
import { Wa, WAIcon } from './Common'
export function Chat() {
  const { t, s } = useLang(),
    [history, update] = useState([]),
    [typing, setTyping] = useState(false),
    timer = useRef(null),
    thread = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (thread.current) thread.current.scrollTop = thread.current.scrollHeight
  }, [history, typing])
  function ask(i) {
    if (typing) return
    update([...history, { i, answered: false }])
    setTyping(true)
    timer.current = setTimeout(() => {
      update((prev) =>
        prev.map((v, j) =>
          j === prev.length - 1 ? { ...v, answered: true } : v,
        ),
      )
      setTyping(false)
    }, 900)
  }
  function clear() {
    clearTimeout(timer.current)
    update([])
    setTyping(false)
  }
  return (
    <>
      <div className="chat-head">
        <span className="avatar">
          <Lotus />
        </span>
        <b>{s('faq')}</b>
        <button onClick={clear}>
          <Trash2 size={13} />
          {s('clear')}
        </button>
      </div>
      <div className="chat-body">
        <div
          className="thread"
          ref={thread}
          role="log"
          aria-live="polite"
          aria-relevant="additions text"
        >
          {history.map(({ i, answered }, j) => (
            <React.Fragment key={j}>
              <p className="bubble out">{t(faqs[i].q)}</p>
              {answered && <p className="bubble in">{t(faqs[i].a)}</p>}
            </React.Fragment>
          ))}
          {typing && (
            <p className="bubble in typing" aria-label={s('typing')}>
              <i />
              <i />
              <i />
            </p>
          )}
        </div>
        <div className="questions">
          {faqs.map((v, i) => (
            <button key={i} disabled={typing} onClick={() => ask(i)}>
              {t(v.q)}
            </button>
          ))}
        </div>
        <div className="chat-more">
          <p>{s('another')}</p>
          <Wa
            type="faq"
            data={{
              question: history.length ? t(faqs[history.at(-1).i].q) : '',
            }}
          >
            <WAIcon />
            {s('askWA')}
          </Wa>
        </div>
      </div>
    </>
  )
}
export function Lightbox({ index, setIndex, close }) {
  const { s, t } = useLang(),
    start = useRef(0),
    step = (dir) => setIndex((v) => (v + dir + gallery.length) % gallery.length)
  useEffect(() => {
    const key = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault()
        step(e.key === 'ArrowRight' ? 1 : -1)
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])
  return (
    <Dialog title={s('galleryLabel')} wide close={close}>
      <div
        className="lightbox"
        onTouchStart={(e) => {
          start.current = e.changedTouches[0].clientX
        }}
        onTouchEnd={(e) => {
          const d = e.changedTouches[0].clientX - start.current
          if (Math.abs(d) > 45) step(d < 0 ? 1 : -1)
        }}
      >
        <img
          src={gallery[index].src}
          alt={t(gallery[index].alt)}
          decoding="async"
        />
        <div className="lightbox-nav">
          <button
            className="icon-btn"
            aria-label={s('previous')}
            onClick={() => step(-1)}
          >
            <ArrowLeft />
          </button>
          <p aria-live="polite">
            {t(gallery[index].caption)}{' '}
            <small>
              {index + 1} / {gallery.length}
            </small>
          </p>
          <button
            className="icon-btn"
            aria-label={s('nextPhoto')}
            onClick={() => step(1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </Dialog>
  )
}
export function Notes() {
  const { s, t } = useLang(),
    reduce = useReducedMotion(),
    [paused, pause] = useState(false),
    ref = useRef(null)
  useEffect(() => {
    if (paused || reduce) return
    const el = ref.current
    let timer
    const obs = new IntersectionObserver(([e]) => {
      clearInterval(timer)
      if (e.isIntersecting)
        timer = setInterval(() => {
          if (document.hidden || innerWidth >= 768) return
          const step = el.children[1].offsetLeft - el.children[0].offsetLeft
          const idx =
            (Math.round(el.scrollLeft / step) + 1) % testimonials.length
          el.scrollTo({ left: idx * step, behavior: 'smooth' })
        }, 5500)
    })
    obs.observe(el)
    return () => {
      clearInterval(timer)
      obs.disconnect()
    }
  }, [paused, reduce])
  return (
    <>
      <div
        className="notes"
        ref={ref}
        tabIndex={0}
        aria-label={s('notes')}
        onTouchStart={() => pause(true)}
        onFocus={() => pause(true)}
      >
        {testimonials.map((v, i) => (
          <article
            className={'student-note ' + (i % 2 ? 'message-note' : '')}
            key={i}
          >
            <Star size={15} />
            <blockquote>“{t(v.quote)}”</blockquote>
            <b>
              {t(v.name)} · {t(v.location)}
            </b>
            <small>{t(v.program)}</small>
          </article>
        ))}
      </div>
      <button className="notes-toggle text-btn" onClick={() => pause(!paused)}>
        {paused ? <Play size={14} /> : <Pause size={14} />}{' '}
        {s(paused ? 'play' : 'pause')}
      </button>
    </>
  )
}
export function MessageForm() {
  const { lang, s } = useLang(),
    [name, setName] = useState(''),
    [message, setMessage] = useState('')
  return (
    <form
      className="message-form"
      onSubmit={(e) => {
        e.preventDefault()
        if (!name.trim() || !message.trim()) return
        window.open(
          waLink('message', { name, message }, lang),
          '_blank',
          'noopener,noreferrer',
        )
      }}
    >
      <h3>{s('message')}</h3>
      <label>
        {s('name')}
        <input
          required
          maxLength={80}
          autoComplete="given-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <label>
        {s('yourMessage')}
        <textarea
          required
          maxLength={600}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>
      <button
        className="btn outline"
        disabled={!name.trim() || !message.trim()}
      >
        <WAIcon />
        {s('send')}
      </button>
    </form>
  )
}

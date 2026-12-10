import React, { useRef, useState, useSyncExternalStore } from 'react'
import {
  Award,
  Sprout,
  HeartPulse,
  Baby,
  Hourglass,
  UsersRound,
  Sun,
  Feather,
  Footprints,
  Leaf,
  ArrowUpRight,
  Flame,
} from 'lucide-react'
import { instructor as content } from '../content/instructor'
import { useLang } from '../utils/lang'
import { useReducedMotion } from '../utils/motion'
import { Wa, WAIcon } from './Common'
import { DisplayHeading } from './AccentWord'
import TeacherPortrait from './TeacherPortrait'
import { useTeacherMotion } from './useTeacherMotion'

const wideQuery = '(min-width: 1024px)'
function subscribe(fn) {
  const q = matchMedia(wideQuery)
  q.addEventListener('change', fn)
  return () => q.removeEventListener('change', fn)
}
const stampIcons = [Award, Sprout, HeartPulse, Baby],
  statIcons = [Hourglass, UsersRound, Sun],
  principleIcons = [Feather, Footprints, Leaf]
export default function Meet({ trial }) {
  const { t, lang } = useLang(),
    section = useRef(null),
    reduced = useReducedMotion()
  const wide = useSyncExternalStore(
    subscribe,
    () => matchMedia(wideQuery).matches,
    () => false,
  )
  const [selected, setSelected] = useState(null)
  useTeacherMotion(section, wide, reduced, lang)
  const locale = lang === 'hi' ? 'hi-IN-u-nu-deva' : 'en'
  return (
    <section
      ref={section}
      id="khusi"
      className="teacher"
      aria-labelledby="teacher-title"
    >
      <div className="teacher-sky" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <svg
        className="teacher-night-edge"
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 0H1440V42C1210 16 995 65 705 46S258 9 0 50Z"
          fill="#2A1B14"
        />
      </svg>
      <svg className="teacher-smoke" aria-hidden="true">
        <path />
      </svg>
      <div className="teacher-wrap">
        <div className="teacher-story">
          <div className="teacher-intro">
            <p className="teacher-label">
              <span />
              {t(content.label)}
            </p>
            <DisplayHeading
              id="teacher-title"
              parts={content.headingAccent[lang]}
              tone="light"
            />
          </div>
          <TeacherPortrait wide={wide} t={t} />
          <div className="teacher-chapters">
            <svg
              className="teacher-thread"
              aria-hidden="true"
              viewBox="0 0 30 600"
              preserveAspectRatio="none"
            >
              <path d="M16 -22C-5 52 29 97 15 166S-1 252 14 315S25 387 12 462S26 555 13 626" />
            </svg>
            {content.chapters.map(({ tag, title, text }, i) => (
              <article className="teacher-chapter" key={i}>
                <span className="teacher-marker" aria-hidden="true">
                  <Flame size={14} />
                </span>
                <div className="teacher-passage">
                  <p className="teacher-tag">{t(tag)}</p>
                  <h3>{t(title)}</h3>
                  <p className="teacher-prose">
                    <span aria-hidden="true" className="teacher-soft-ink">
                      {t(text)}
                    </span>
                    {t(text)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="teacher-quotation">
          <span aria-hidden="true">“</span>
          <blockquote aria-label={t(content.quote)}>
            <span aria-hidden="true">
              {t(content.quote)
                .split(' ')
                .map((word, i) => (
                  <React.Fragment key={i}>
                    <span className="teacher-word">{word}</span>{' '}
                  </React.Fragment>
                ))}
            </span>
          </blockquote>
          <svg viewBox="0 0 220 12" aria-hidden="true">
            <path pathLength="1" d="M2 8Q90 0 217 6M47 10Q108 5 170 7" />
          </svg>
        </div>
        <div className="teacher-record">
          <h3 className="teacher-label">
            <span />
            {t(content.credentialsHeading)}
          </h3>
          <div className="teacher-stamps">
            {content.credentials.map((badge, i) => {
              const Icon = stampIcons[i]
              return (
                <div
                  key={i}
                  className="teacher-stamp-slot"
                  data-active={selected === i}
                >
                  <button
                    type="button"
                    className="teacher-stamp"
                    aria-describedby={'teacher-detail-' + i}
                    aria-expanded={selected === i}
                    onClick={() => setSelected(selected === i ? null : i)}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') setSelected(null)
                    }}
                  >
                    <Icon aria-hidden="true" />
                    <strong>{t(badge)}</strong>
                  </button>
                  <p id={'teacher-detail-' + i} className="teacher-detail">
                    {t(content.badgeDescriptions[i])}
                  </p>
                </div>
              )
            })}
          </div>
          <dl className="teacher-totals">
            {content.counters.map(([n, label], i) => {
              const Icon = statIcons[i]
              return (
                <div key={n}>
                  <dt>{t(label)}</dt>
                  <dd>
                    <Icon aria-hidden="true" />
                    <span className="teacher-value" data-goal={n}>
                      {n.toLocaleString(locale)}+
                    </span>
                    <svg
                      className="teacher-arc"
                      viewBox="0 0 150 90"
                      aria-hidden="true"
                    >
                      <path
                        pathLength="1"
                        d="M8 77C-10 12 73-11 114 10Q147 26 143 59"
                      />
                    </svg>
                  </dd>
                </div>
              )
            })}
          </dl>
        </div>
        <div className="teacher-method">
          <h3 className="teacher-label">
            <span />
            {t(content.approach)}
          </h3>
          <ul>
            {content.principles.map((v, i) => {
              const Icon = principleIcons[i]
              return (
                <li key={i}>
                  <Icon aria-hidden="true" />
                  {t(v)}
                </li>
              )
            })}
          </ul>
        </div>
        <div className="teacher-end">
          <h3>{t(content.closing)}</h3>
          <div>
            <Wa type="khusi" className="btn teacher-chat magnetic">
              <WAIcon />
              {t(content.chat)}
            </Wa>
            <button
              type="button"
              className="btn teacher-trial magnetic"
              onClick={trial}
            >
              {t(content.trial)}
              <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

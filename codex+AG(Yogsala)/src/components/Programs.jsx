import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../utils/motion'
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react'
import { programs, quiz } from '../content/programs'
import { useLang } from '../utils/lang'
import { Catalogue, Pass } from './Catalogue'
import Dialog from './Dialog'
import { Label } from './Common'
const tabs = ['goal', 'style', 'audience'],
  filters = [
    'all',
    'online',
    'offline',
    'beginner',
    'intermediate',
    'one',
    'group',
  ]
export default function Programs({ open }) {
  const { t, s } = useLang(),
    reduce = useReducedMotion(),
    [touched, touch] = useState(false),
    [tab, setTab] = useState('goal'),
    [filter, setFilter] = useState('all'),
    [all, showAll] = useState(false),
    [loading, setLoading] = useState(false),
    [guide, setGuide] = useState(false),
    [answer, setAnswer] = useState([]),
    [chosen, choose] = useState([]),
    timer = useRef(),
    list = useRef(),
    tabRefs = useRef([])
  useEffect(() => () => clearTimeout(timer.current), [])
  const changeTab = (v) => {
    touch(true)
    setTab(v)
    choose([])
    setLoading(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setLoading(false), 190)
    list.current?.scrollTo({ left: 0 })
  }
  const passFilter = (p) =>
    filter === 'all' ||
    p.level === filter ||
    p.mode === filter ||
    p.format === filter ||
    (p.mode === 'both' && ['online', 'offline'].includes(filter)) ||
    (p.format === 'both' && ['one', 'group'].includes(filter))
  const matching = (
    chosen.length ? chosen : programs.filter((p) => p.tabs.includes(tab))
  )
    .filter(passFilter)
    .sort((a, b) => Number(b.id === 'trial') - Number(a.id === 'trial'))
  const recommend = () => {
    const ids = quiz[0].options.find(([key]) => key === answer[0])[2],
      found = ids
        .map((id) => programs.find((p) => p.id === id))
        .filter(Boolean)
        .filter((p) => p.mode === 'both' || p.mode === answer[2])
    const same = found.filter((p) => p.level === answer[1])
    choose(
      (same.length
        ? same
        : [programs.find((p) => p.id === 'practice-28')].filter(Boolean)
      ).slice(0, 3),
    )
    setFilter('all')
    setGuide(false)
    showAll(true)
    setTimeout(
      () =>
        document
          .querySelector('.match-label')
          ?.scrollIntoView({
            block: 'center',
            behavior: reduce ? 'instant' : 'smooth',
          }),
      80,
    )
  }
  const controls = (
    <>
      <div className="program-bar">
        <div className="tab-list" role="tablist" aria-label={s('catalogue')}>
          {tabs.map((k, i) => (
            <button
              key={k}
              ref={(el) => (tabRefs.current[i] = el)}
              role="tab"
              id={'tab-' + k}
              aria-controls="results"
              aria-selected={tab === k}
              tabIndex={tab === k ? 0 : -1}
              onClick={() => changeTab(k)}
              onKeyDown={(e) => {
                const d =
                  e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
                if (d) {
                  e.preventDefault()
                  const j = (i + d + 3) % 3
                  changeTab(tabs[j])
                  tabRefs.current[j].focus()
                }
              }}
            >
              {s(k)}
              {tab === k && <motion.i layoutId="tab-underline" />}
            </button>
          ))}
        </div>
        <button
          className="quiz-link"
          onClick={() => {
            setAnswer([])
            setGuide(true)
          }}
        >
          <Sparkles size={16} />
          {s('quick')}
          <ArrowRight size={16} />
        </button>
      </div>
      <div className="filters">
        {filters.map((k) => (
          <button
            key={k}
            aria-pressed={k === filter}
            onClick={() => {
              touch(true)
              setFilter(k)
            }}
          >
            {s(k)}
          </button>
        ))}
      </div>
      <div className="result-label">
        <span aria-live="polite">
          {matching.length} {s('results')}
        </span>
        <button className="view-toggle under" onClick={() => showAll(!all)}>
          {s(all ? 'swipe' : 'viewAll')}
        </button>
      </div>
      {chosen.length > 0 && (
        <div className="match-label">
          {s('matches')}{' '}
          <button className="under" onClick={() => choose([])}>
            {s('reset')}
          </button>
        </div>
      )}
    </>
  )
  const cards = (
    <div id="results" role="tabpanel" aria-labelledby={'tab-' + tab}>
      {loading ? (
        <div className="skeletons" aria-busy="true">
          {[1, 2, 3].map((x) => (
            <div key={x} />
          ))}
        </div>
      ) : matching.length ? (
        <div ref={list} className={'tickets ' + (all ? 'all-tickets' : '')}>
          {matching.map((p) => (
            <motion.div
              layout={touched && !reduce}
              initial={touched ? { opacity: 0, y: reduce ? 0 : 8 } : false}
              animate={{ opacity: 1, y: 0 }}
              key={p.id}
            >
              <Pass p={p} open={open} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="empty">
          {s('empty')}{' '}
          <button className="under" onClick={() => setFilter('all')}>
            {s('reset')}
          </button>
        </div>
      )}
    </div>
  )
  return (
    <>
      <Catalogue controls={controls} list={cards} />
      {guide && (
        <Dialog close={() => setGuide(false)} title={s('quiz')}>
          <Label>{s('quiz')}</Label>
          {answer.length < 3 ? (
            <>
              <h3>{t(quiz[answer.length].q)}</h3>
              <p className="small-note">{answer.length + 1} / 3</p>
              <div className="quiz-choices">
                {quiz[answer.length].options.map(([key, label]) => (
                  <button key={key} onClick={() => setAnswer([...answer, key])}>
                    {t(label)}
                    <ArrowRight size={16} />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <h3>{s('matches')}</h3>
              <p>
                {answer
                  .map((v, i) => t(quiz[i].options.find(([k]) => k === v)[1]))
                  .join(' · ')}
              </p>
              <button className="btn primary" onClick={recommend}>
                {s('recommend')}
                <ArrowRight size={16} />
              </button>
            </>
          )}
          {answer.length > 0 && (
            <button
              className="text-btn"
              onClick={() => setAnswer(answer.slice(0, -1))}
            >
              <ArrowLeft size={16} />
              {s('back')}
            </button>
          )}
        </Dialog>
      )}
    </>
  )
}

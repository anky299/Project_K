import React, { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, MapPin, Ticket } from 'lucide-react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../utils/motion'
import { site } from '../content/site'
import { days } from '../content/programs'
import { useLang } from '../utils/lang'
import Dialog from './Dialog'
import { Label, Wa, WAIcon } from './Common'
const steps = ['details', 'mode', 'format', 'timing', 'yourDetails', 'action']
export default function Picker({ p, close }) {
  const { s, t } = useLang(),
    reduce = useReducedMotion(),
    [step, next] = useState(1),
    [summary, finish] = useState(false),
    [mode, setMode] = useState(p.mode === 'both' ? 'online' : p.mode),
    [format, setFormat] = useState(p.format === 'both' ? 'group' : p.format),
    [day, setDay] = useState(0),
    [time, setTime] = useState(''),
    [name, setName] = useState(''),
    [note, setNote] = useState('')
  const title = useRef(null)
  useEffect(() => {
    title.current?.focus({ preventScroll: true })
  }, [step, summary])
  const choices = (list, value, set) => (
    <div className="choices">
      {list.map((k) => (
        <button
          type="button"
          key={k}
          aria-pressed={value === k}
          onClick={() => set(k)}
        >
          {value === k && <Check size={15} />} {s(k)}
        </button>
      ))}
    </div>
  )
  const data = {
    program: t(p.name),
    mode: s(mode),
    format: s(format),
    day: time === 'flex' ? '' : t(days[day]),
    time: time === 'flex' ? s('flex') : time,
    name: name.trim(),
    note: note.trim(),
  }
  const slots = p.slots.find((sl) => sl.day === day)?.[mode] ?? []
  return (
    <Dialog className="studio-booking" close={close} title={t(p.name)}>
      <Label>
        {s('pass')} · {p.duration} {s('minute')}
      </Label>
      <h3 className="picker-program">{t(p.name)}</h3>
      <div
        className="progress-track"
        aria-label={s('step') + ' ' + step + '/5'}
      >
        <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0 10Q25 1 50 10T100 10T150 10T200 10T250 10T300 10"
            fill="none"
            stroke="#ccbaa1"
          />
        </svg>
        {steps.slice(1).map((k, i) => (
          <span key={k} className={step > i ? 'filled' : ''} />
        ))}
      </div>
      <h4 className="step-title" ref={title} tabIndex="-1">
        {summary ? s('summary') : step + '/5 · ' + s(steps[step])}
      </h4>
      {summary ? (
        <motion.div
          className="stub"
          initial={{ scale: reduce ? 1 : 1.06, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <Ticket size={27} />
          <dl>
            {[
              ['program', data.program],
              ['classMode', data.mode],
              ['classFormat', data.format],
              ['day', data.day],
              ['time', data.time],
              ['name', data.name],
            ]
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k}>
                  <dt>{s(k)}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
          </dl>
          <p>{s('confirmNote')}</p>
          <p className="small-note">{s('feeLine')}</p>
          <Wa
            type={p.id === 'trial' ? 'trial' : 'booking'}
            data={data}
            className="btn primary"
          >
            <WAIcon />
            {s('confirm')}
          </Wa>
          <button className="text-btn" onClick={() => finish(false)}>
            {s('back')}
          </button>
        </motion.div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (step < 5) next(step + 1)
          }}
        >
          <motion.div
            key={step}
            initial={{ opacity: 0.3, rotateY: step === 0 && !reduce ? -30 : 0 }}
            animate={{ opacity: 1, rotateY: 0 }}
            className="step-content"
          >
            {step === 0 && (
              <>
                <p>{t(p.description)}</p>
                <h5>{s('benefits')}</h5>
                <ul>
                  {p.benefits.map((v, i) => (
                    <li key={i}>{t(v)}</li>
                  ))}
                </ul>
                <h5>{s('ideal')}</h5>
                <p>{t(p.idealFor)}</p>
                <p className="small-note">
                  {s('focus')} · {p.focusAreas.map(t).join(' · ')} ·{' '}
                  {p.sessionsPerWeek} {s('week')}
                </p>
                <aside>
                  <b>{s('care')}</b> {t(p.precautions)}
                </aside>
              </>
            )}
            {step === 1 && (
              <>
                {choices(
                  p.mode === 'both' ? ['online', 'offline'] : [p.mode],
                  mode,
                  (v) => {
                    setMode(v)
                    setTime('')
                  },
                )}
                {mode === 'offline' ? (
                  <p>
                    <MapPin size={15} /> {t(site.city)} ·{' '}
                    <a
                      className="under"
                      href={site.maps}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {s('maps')}
                    </a>
                  </p>
                ) : (
                  <p>{s('onlineInfo')}</p>
                )}
              </>
            )}
            {step === 2 &&
              choices(
                p.format === 'both' ? ['group', 'one'] : [p.format],
                format,
                setFormat,
              )}
            {step === 3 && (
              <>
                <p className="small-note">{s('demoTime')}</p>
                <div className="days">
                  {days.map((v, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-pressed={day === i}
                      onClick={() => {
                        setDay(i)
                        setTime('')
                      }}
                    >
                      {t(v)}
                    </button>
                  ))}
                </div>
                <div className="choices">
                  {slots.map((slot) => (
                    <button
                      key={slot.time}
                      disabled={!slot.available}
                      type="button"
                      aria-pressed={time === slot.time}
                      onClick={() => setTime(slot.time)}
                    >
                      {slot.time}
                    </button>
                  ))}
                </div>
                {slots.length === 0 && <p>{s('noSlots')}</p>}
                <div className="choices">
                  <button
                    type="button"
                    aria-pressed={time === 'flex'}
                    onClick={() => setTime('flex')}
                  >
                    {s('flex')}
                  </button>
                </div>
              </>
            )}
            {step === 4 && (
              <>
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
                  {s('note')}
                  <textarea
                    maxLength={350}
                    aria-describedby="note-help"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                </label>
                <p className="small-note" id="note-help">
                  {s('noteHelp')}
                </p>
              </>
            )}
            {step === 5 && (
              <div className="action-choice">
                <button
                  type="button"
                  className="btn primary"
                  onClick={() => finish(true)}
                >
                  <Ticket size={17} />
                  {s('book')}
                </button>
                <Wa type="chat_program" data={data}>
                  <WAIcon />
                  {s('chatFirst')}
                </Wa>
              </div>
            )}
          </motion.div>
          <div className="picker-nav">
            {step > 1 && (
              <button
                type="button"
                className="text-btn"
                onClick={() => next(step - 1)}
              >
                <ArrowLeft size={16} />
                {s('back')}
              </button>
            )}
            {step < 5 && (
              <button
                type="submit"
                className="btn primary"
                disabled={(step === 3 && !time) || (step === 4 && !name.trim())}
              >
                {s('next')}
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        </form>
      )}
    </Dialog>
  )
}

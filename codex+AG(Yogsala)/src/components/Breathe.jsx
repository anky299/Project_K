import React, { useState, useEffect } from 'react'
import { Play, Square } from 'lucide-react'
import { useLang } from '../utils/lang'
import { Lotus } from './Art'
import { Wa } from './Common'
export default function Breathe() {
  const { s } = useLang(),
    [start, run] = useState(0),
    [elapsed, setTime] = useState(0),
    [complete, setComplete] = useState(false)
  useEffect(() => {
    if (!start) return
    const update = () => {
      const v = Math.min(60, Math.floor((Date.now() - start) / 1000))
      setTime(v)
      if (v === 60) {
        setComplete(true)
        run(0)
      }
    }
    update()
    const id = setInterval(update, 160)
    return () => clearInterval(id)
  }, [start])
  const phase =
    elapsed % 14 < 4 ? 'inhale' : elapsed % 14 < 8 ? 'hold' : 'exhale'
  return (
    <div className="breath-card">
      <div className={'breath-lotus ' + (start ? 'breathing' : '')}>
        <Lotus />
      </div>
      <h3>{s('breathe')}</h3>
      <p aria-live="polite">
        {complete ? s('done') : start ? s(phase) : s('breatheLead')}
      </p>
      {start && (
        <span className="timer">
          {String(Math.floor((60 - elapsed) / 60)).padStart(2, '0')}:
          {String((60 - elapsed) % 60).padStart(2, '0')}
        </span>
      )}
      <div className="actions">
        <button
          className="btn outline"
          onClick={() => {
            setComplete(false)
            setTime(0)
            run(start ? 0 : Date.now())
          }}
        >
          {start ? <Square size={14} /> : <Play size={14} />}{' '}
          {s(start ? 'stop' : 'start')}
        </button>
        {complete && <Wa type="why" />}
      </div>
    </div>
  )
}

import React, { useEffect, useState } from 'react'
import { Mandala } from './Art'
export function Pond() {
  return (
    <svg
      className="lotus-water"
      viewBox="0 0 1200 115"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 39Q200 18 374 41T785 44T1200 31V115H0Z" fill="#214b44" />
      {[
        [98, 77, 1],
        [410, 59, 0.7],
        [777, 83, 0.9],
        [1100, 60, 0.85],
      ].map(([x, y, k]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
          <g
            className="water-ripple"
            fill="none"
            stroke="#bbceaa"
            strokeWidth=".9"
            opacity=".6"
          >
            <ellipse rx="53" ry="6" />
            <ellipse rx="76" ry="10" />
          </g>
          <g className="water-flower">
            <path fill="#839a72" d="M-34 0q9-12 34-4l-13 4 16 1Q-16 9-34 0Z" />
            <g fill="#efb0aa" stroke="#965f64" strokeWidth=".8">
              <path d="M0 0Q-18-5-20-20Q-6-17 0-3Q5-17 20-20Q16-4 0 0Z" />
              <path d="M0 0Q-13-13 0-29Q13-12 0 0Z" />
              <path d="M0 0Q-18 2-27-12Q-8-13 0 0Q8-13 27-12Q17 2 0 0Z" />
            </g>
          </g>
        </g>
      ))}
    </svg>
  )
}
export function Flies({ count, cap }) {
  return (
    <div className="scene-flies" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i
          key={i}
          className={i >= cap ? 'wide-spark' : ''}
          style={{
            left: ((i * 37) % 97) + '%',
            top: ((i * 17) % 81) + 10 + '%',
            animationDelay: -i * 0.73 + 's',
          }}
        />
      ))}
    </div>
  )
}
export default function CourtyardArt({ reduced }) {
  const [wide, setWide] = useState(
    () => matchMedia('(min-width:768px)').matches,
  )
  useEffect(() => {
    const q = matchMedia('(min-width:768px)'),
      sync = () => setWide(q.matches)
    q.addEventListener('change', sync)
    return () => q.removeEventListener('change', sync)
  }, [])
  return (
    <div className="courtyard-art" aria-hidden="true">
      {wide && <Mandala className="court-wheel" />}
      {(wide ? [7, 55, 93] : [14, 86]).map((x, i) => (
        <svg
          className="hanging-lamp"
          key={x}
          style={{
            left: x + '%',
            height: 105 + i * 21,
            animationDelay: -i + 's',
          }}
          viewBox="0 0 80 140"
        >
          <path
            d="M40 0v55m0 0L18 94m22-39 22 39"
            stroke="#875b2f"
            strokeWidth="2"
            fill="none"
          />
          <ellipse cx="40" cy="94" rx="23" ry="6" fill="#dfb05b" />
          <path d="M17 94q24 35 46 0-21 8-46 0" fill="#a06632" />
          <path
            className="lamp-flame"
            d="M40 94q-11-8 1-25 12 18-1 25"
            fill="#ffe39b"
          />
          <path d="M40 111v8m-5 3h10" stroke="#8f642f" />
        </svg>
      ))}
      {!reduced && <Flies count={wide ? 15 : 4} cap={4} />}
      <Pond />
      <svg
        className="court-thread"
        viewBox="0 0 1000 470"
        preserveAspectRatio="none"
      >
        <path
          d="M30 0C-35 140 150 7 333 30S445 100 533 109"
          fill="none"
          stroke="#846237"
        />
      </svg>
    </div>
  )
}

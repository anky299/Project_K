import React from 'react'
import { Mandala } from './Art'
import { Flies } from './CourtyardArt'

export function Horizon() {
  return (
    <svg
      className="final-horizon"
      viewBox="0 0 1440 360"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <g className="far-hills" fill="#4c2b48">
        <path d="M0 155q160-85 325-12t310-10q165-105 345-10t280-28q110-32 180-4v290H0Z" />
      </g>
      <g className="mid-hills" fill="#321d38">
        <path d="M0 245Q175 162 340 210T720 188T1080 194T1440 176V360H0Z" />
        {[58, 128, 1300, 1372].map((x, i) => (
          <g key={x} transform={`translate(${x},${206 + (i % 2) * 10})`}>
            <path
              d="M-22 8v-24h4q10-6 18-22 8 16 18 22h4V8Zm15-1h12v-13q-6-13-12 0Z"
              fillRule="evenodd"
            />
            <path d="M-2-36v-10l3-5 1 15Z" />
          </g>
        ))}
      </g>
      {[false, true].map((flip) => (
        <g
          key={String(flip)}
          transform={flip ? 'translate(1440 12) scale(-.85 .9)' : undefined}
        >
          <g className="palm-fronds" fill="#23142a">
            <path d="M-11 320q82-76 74-185-6 112-56 172Z" />
            {Array.from({ length: 7 }, (_, i) => (
              <g key={i} transform={`rotate(${(i - 3) * 24} 63 136)`}>
                <path d="M63 136Q85 79 138 66Q96 86 63 136Z" />
              </g>
            ))}
          </g>
        </g>
      ))}
    </svg>
  )
}

export function ThreeLotusPond() {
  return (
    <svg
      className="lotus-water"
      viewBox="0 0 1200 110"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="plum-pond" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#351e3d" stopOpacity="0.72" />
          <stop offset="65%" stopColor="#2a1a3a" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#2a1a3a" stopOpacity="1" />
        </linearGradient>
      </defs>
      <path d="M0 34Q260 16 540 36T1200 28V110H0Z" fill="url(#plum-pond)" />
      {[
        [185, 68, 0.92],
        [610, 74, 0.85],
        [1020, 62, 0.95],
      ].map(([x, y, k]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
          <g
            className="water-ripple"
            fill="none"
            stroke="#e8a0a8"
            strokeWidth=".85"
            opacity=".42"
          >
            <ellipse rx="50" ry="6" />
            <ellipse rx="74" ry="9" />
          </g>
          <g className="water-flower">
            <path fill="#6d5672" d="M-32 0q9-11 32-4l-12 4 15 1Q-15 8-32 0Z" />
            <g fill="#efb0aa" stroke="#965f64" strokeWidth=".8">
              <path d="M0 0Q-17-5-19-19Q-5-16 0-3Q5-16 19-19Q15-4 0 0Z" />
              <path d="M0 0Q-12-12 0-27Q12-11 0 0Z" />
              <path d="M0 0Q-17 2-25-11Q-7-12 0 0Q7-12 25-11Q16 2 0 0Z" />
            </g>
          </g>
        </g>
      ))}
    </svg>
  )
}

export default function FinaleArt({ wide, reduced }) {
  return (
    <div className="final-art" aria-hidden="true">
      <div className="final-sunset" />
      <div className="final-night" />
      <div className="final-sun-wrap">
        {wide && <Mandala className="final-wheel" />}
        <div className="final-sun" />
      </div>
      <div className="final-moon" />
      <div className="final-stars">
        {Array.from({ length: wide ? 30 : 15 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 31.73) % 96) + 2 + '%',
              top: ((i * 21.19) % 62) + 4 + '%',
              animationDelay: -i * 0.37 + 's',
            }}
          />
        ))}
      </div>
      <Horizon />
      <ThreeLotusPond />
      {!reduced && <Flies count={wide ? 8 : 4} cap={4} />}
    </div>
  )
}

import React from 'react'
import { Mandala } from './Art'
import { instructor } from '../content/instructor'

function Marigold({ className }) {
  return (
    <svg
      className={'teacher-sprig ' + className}
      viewBox="0 0 100 160"
      aria-hidden="true"
    >
      <g stroke="#536439" strokeWidth="1.5" strokeLinejoin="round">
        <path
          fill="none"
          d="M14 158Q38 120 45 83T68 21M35 110Q61 98 76 66M43 82Q31 71 24 54"
        />
        {[
          [27, 129, -35],
          [34, 111, 35],
          [42, 89, -40],
          [45, 71, 28],
          [56, 42, -24],
          [62, 92, 35],
          [69, 78, -20],
        ].map(([x, y, r]) => (
          <g key={y} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path fill="#879057" d="M0 0Q-14-8-9-29Q4-20 0 0Z" />
            <path fill="none" d="M0 0L-8-25" />
          </g>
        ))}
      </g>
      {[
        [68, 21, 1],
        [78, 65, 0.58],
        [24, 52, 0.44],
      ].map(([x, y, size]) => (
        <g key={y} transform={`translate(${x} ${y}) scale(${size})`}>
          <g className="teacher-blossom">
            {[0, 1, 2].map((layer) => (
              <g
                key={layer}
                transform={`rotate(${layer * 15}) scale(${1 - layer * 0.25})`}
              >
                {Array.from({ length: 12 }, (_, j) => (
                  <path
                    key={j}
                    transform={`rotate(${30 * j})`}
                    d="M0 2C-3-3-9-9-7-14Q-8-19-4-17Q-2-22 1-18Q6-21 6-15Q8-9 0 2Z"
                    fill={['#d7841b', '#f1a229', '#f8bf4a'][layer]}
                    stroke="#a85a1c"
                    strokeWidth=".85"
                  />
                ))}
              </g>
            ))}
            <circle r="3" fill="#9b5217" />
          </g>
        </g>
      ))}
    </svg>
  )
}
export default function TeacherPortrait({ t, wide }) {
  return (
    <figure className="teacher-figure">
      <div className="teacher-stage">
        <div className="teacher-sun-track" aria-hidden="true">
          <div className="teacher-sun" />
        </div>
        <div className="teacher-beams" aria-hidden="true" />
        {wide && (
          <div className="teacher-wheel">
            <Mandala />
          </div>
        )}
        <div className="teacher-tilt">
          <div className="teacher-breath" aria-hidden="true" />
          <div className="teacher-print">
            <img
              src={instructor.portrait}
              alt={t(instructor.portraitAlt)}
              width="840"
              height="1050"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div className="teacher-flowers" aria-hidden="true">
          <Marigold className="sprig-a" />
          <Marigold className="sprig-b" />
          {wide && <Marigold className="sprig-c" />}
        </div>
        <div className="teacher-seal" aria-hidden="true">
          <svg viewBox="0 0 100 100">
            <defs>
              <path
                id="teacher-seal-orbit"
                d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0"
              />
            </defs>
            <circle cx="50" cy="50" r="47" />
            <circle cx="50" cy="50" r="28" />
            <g className="teacher-seal-text">
              <text>
                <textPath href="#teacher-seal-orbit" textLength="222">
                  {t(instructor.seal)}
                </textPath>
              </text>
            </g>
            <g
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <path d="M32 56h36m-32 4h28m-23-8a9 9 0 0 1 18 0m-9-14v-5m-10 8-4-4m24 4 4-4m-28 11-5-1m33 1 5-1" />
            </g>
          </svg>
        </div>
      </div>
      <figcaption>
        <svg aria-hidden="true" viewBox="0 0 52 43">
          <path pathLength="1" d="M49 37C27 46 10 27 10 8m-7 9 7-12 8 10" />
        </svg>
        <span>{t(instructor.caption)}</span>
      </figcaption>
    </figure>
  )
}

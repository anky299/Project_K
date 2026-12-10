import React from 'react'
import { Salutation } from './DayIllustrations'

const colors = ['#FFD9B8', '#FFF1D6', '#F8D48A', '#E8A0A8', '#2A1B14']
const bottoms = ['#fff2db', '#fff7e6', '#fbe9c5', '#f2d8c3', '#393040']
export const waveShapes = [
  [
    'M-60 52Q135 6 322 51T700 53T1060 40T1460 48',
    'M-60 61Q135 26 322 34T700 63T1060 54T1460 37',
  ],
  [
    'M-60 80Q154 121 349 75T760 83T1124 73T1460 79',
    'M-60 72Q154 109 349 86T760 67T1124 87T1460 70',
  ],
  [
    'M-60 110Q142 71 372 102T801 106T1125 97T1460 103',
    'M-60 103Q142 83 372 114T801 95T1125 109T1460 96',
  ],
]
const closeWave = 'V145H-60Z'
export { closeWave }
export default function DaySky({ wide, reduced }) {
  const poseIds = wide && !reduced ? [0, 1, 2, 3, 4, 5, 6] : [1]
  return (
    <div className="day-landscape" aria-hidden="true">
      {colors.map((c, i) => (
        <div
          key={c}
          data-sky={i}
          className="day-sky-wash"
          style={{
            opacity: i === 0 ? 1 : 0,
            backgroundImage: `linear-gradient(138deg,${c},${bottoms[i]} 80%)`,
          }}
        />
      ))}
      <div className="day-scenery">
        <svg
          className="day-chakra"
          viewBox="-180 -180 360 360"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
        >
          {[55, 86, 90, 131, 137, 159, 163].map((r) => (
            <circle key={r} r={r} />
          ))}
          {Array.from({ length: 24 }, (_, i) => (
            <g key={i} transform={'rotate(' + i * 15 + ')'}>
              <path d="M0-53Q-20-69 0-88Q20-69 0-53ZM0-90Q-29-103 0-131Q29-103 0-90ZM0-137q-10-10 0-20 10 10 0 20Z" />
              <circle cy="-168" r="1.5" />
            </g>
          ))}
        </svg>
        <svg className="salutation-plate" viewBox="0 0 210 205">
          {poseIds.map((id, i) => (
            <g key={id} data-salutation={id} style={{ opacity: i ? 0 : 1 }}>
              <Salutation index={id} />
            </g>
          ))}
        </svg>
        <svg className="day-orbit" viewBox="0 0 360 116" fill="none">
          <path
            d="M18 96Q180-44 342 96"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2 4"
          />
          {[0, 0.25, 0.5, 0.75, 1].map((p) => (
            <circle
              key={p}
              cx={18 + 324 * p}
              cy={96 - 280 * p * (1 - p)}
              r="2"
              fill="currentColor"
            />
          ))}
          <g data-orbit-light="" transform="translate(18 96)">
            <g data-sun="">
              <circle r="21" fill="#eda139" opacity=".14" />
              <circle r="13" fill="#f0a238" />
              <g stroke="#b4782e" strokeWidth="1.2">
                {Array.from({ length: 12 }, (_, i) => (
                  <path
                    key={i}
                    transform={'rotate(' + i * 30 + ')'}
                    d="M0-16v-4"
                  />
                ))}
              </g>
            </g>
            <path
              data-moon=""
              d="M5-14A15 15 0 1 0 16 10A16 16 0 0 1 5-14Z"
              fill="#f8d993"
              opacity="0"
            />
          </g>
        </svg>
        {!reduced && (
          <div className="day-motes">
            {Array.from({ length: wide ? 16 : 6 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: 4 + ((i * 31) % 91) + '%',
                  top: 11 + ((i * 19) % 80) + '%',
                  animationDelay: -i * 1.3 + 's',
                  animationDuration: 7 + (i % 5) + 's',
                }}
              />
            ))}
          </div>
        )}
      </div>
      <svg
        className="day-waves"
        viewBox="0 0 1400 145"
        preserveAspectRatio="none"
      >
        {waveShapes.map(([d], i) => (
          <path
            key={i}
            data-wave={i}
            d={d + closeWave}
            fill={['#F5A623', '#3E5C3A', '#cb757f'][i]}
            opacity={[0.16, 0.11, 0.14][i]}
          />
        ))}
      </svg>
    </div>
  )
}

import React, { useId } from 'react'
export function Lotus({ className = '', ...props }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 45"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M32 36Q17 26 32 5Q47 26 32 36ZM30 36Q13 34 10 14Q27 17 30 36ZM34 36Q51 34 54 14Q37 17 34 36Z" />
      <path d="M28 36Q11 39 3 24Q17 22 28 36ZM36 36Q53 39 61 24Q47 22 36 36ZM10 40Q32 47 54 40" />
    </svg>
  )
}
export function Flower({ x = 0, y = 0, r = 1, color = '#bc7227' }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${r})`}
      stroke={color}
      fill="none"
      strokeWidth="1.25"
    >
      {Array.from({ length: 15 }, (_, i) => (
        <g key={i} transform={'rotate(' + i * 24 + ')'}>
          <path d="M-2 0C-9-6-9-18-6-21C-3-25 1-22 2-20C8-22 9-16 6-11L2 0" />
          <path d="M0-4Q-3-11-4-18" />
        </g>
      ))}
      <circle r="5" fill={color} />
    </g>
  )
}
export function Botanical({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 170 220"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="#7a8050" strokeWidth="1.6">
        <path d="M46 216Q75 142 120 51M65 165Q44 139 35 107M85 128Q119 112 141 89M58 185Q91 165 107 149" />
        {[
          [64, 166, -40],
          [78, 142, 40],
          [95, 103, 28],
          [101, 86, -40],
          [42, 127, -55],
          [88, 163, 45],
          [117, 110, 38],
        ].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path fill="#9d9d72" d="M0 0Q-11-10-4-31Q8-17 0 0Z" />
            <path d="M0 0L-4-28" />
          </g>
        ))}
      </g>
      <Flower x={121} y={48} r={1.55} />
      <Flower x={32} y={96} r={0.97} color="#b37536" />
      <Flower x={144} y={84} r={0.56} />
    </svg>
  )
}
export function Mandala({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 300"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <g transform="translate(150 150)">
        {Array.from({ length: 30 }, (_, i) => (
          <g key={i} transform={'rotate(' + i * 12 + ')'}>
            <path d="M0-48Q-24-83 0-137Q24-83 0-48ZM0-76Q-14-101 0-125Q14-101 0-76Z" />
            <path d="M0-31Q-10-44 0-63Q10-44 0-31Z" />
          </g>
        ))}
        {[29, 45, 66, 103, 141, 145].map((r) => (
          <circle key={r} r={r} />
        ))}
      </g>
    </svg>
  )
}
export function Diya({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 110 84" aria-hidden="true">
      <g fill="#e5a13a">
        <path
          className="flame"
          d="M56 52C35 42 54 24 57 6C74 27 76 39 56 52Z"
        />
        <path fill="#fff1b7" d="M58 48Q48 39 60 23Q66 40 58 48Z" />
      </g>
      <ellipse cx="55" cy="53" rx="41" ry="7" fill="#e8b869" />
      <path d="M14 54Q23 86 56 77Q83 75 96 53Q54 66 14 54Z" fill="#ae642d" />
      <path d="M25 61Q53 72 83 61" fill="none" stroke="#f6d59d" />
    </svg>
  )
}
export function Dhoop() {
  return (
    <svg viewBox="0 0 160 138" className="dhoop" aria-hidden="true">
      <g strokeLinecap="round">
        <path d="M81 100L54 22" stroke="#6d4734" strokeWidth="3" />
        <path d="M54 22l-1.5-4" stroke="#d5823e" strokeWidth="3" />
        <path d="M81 101L72 73" stroke="#bf9451" strokeWidth="3" />
      </g>
      <ellipse cx="79" cy="121" rx="53" ry="5" fill="#b98852" opacity=".2" />
      <path
        d="M56 114Q76 109 66 105H92Q84 112 103 115L107 118Q81 126 51 118Z"
        fill="#b78a41"
      />
      <path
        d="M24 95Q78 116 135 95Q117 120 79 115Q40 115 24 95Z"
        fill="#bd8939"
        stroke="#966d37"
      />
      <ellipse
        cx="80"
        cy="94"
        rx="55"
        ry="11"
        fill="#e3b566"
        stroke="#ab7b3f"
      />
      <ellipse cx="80" cy="93" rx="48" ry="7" fill="#a4763a" />
      <path d="M61 93Q80 81 96 94Q80 101 61 93Z" fill="#cfaa68" />
    </svg>
  )
}
export function Garland() {
  return (
    <svg
      className="garland"
      viewBox="0 0 1440 66"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M-20 0Q110 92 235 0Q350 65 465 0M1040 0Q1140 62 1240 0Q1335 79 1460 0"
        fill="none"
        stroke="#b99860"
        strokeWidth="1.2"
      />
      {[
        [0, 235, 44],
        [235, 465, 32],
        [1040, 1240, 30],
        [1240, 1460, 39],
      ].map(([a, b, h], k) =>
        Array.from({ length: 15 }, (_, i) => {
          const f = i / 14,
            x = a + (b - a) * f,
            y = 4 * h * f * (1 - f)
          return (
            <g
              className="garland-blossom"
              key={k + '-' + i}
              transform={`translate(${x} ${y})`}
            >
              {i % 3 === 0 ? (
                <path d="M0 0Q9 10 4 19Q-4 8 0 0Z" fill="#849367" />
              ) : (
                <g>
                  {Array.from({ length: 7 }, (_, j) => (
                    <ellipse
                      key={j}
                      cy="-3"
                      rx="3"
                      ry="4.5"
                      transform={'rotate(' + j * 51 + ')'}
                      fill={i % 2 ? '#db9c3b' : '#d9a856'}
                    />
                  ))}
                  <circle r="3" fill="#bb7e30" />
                </g>
              )}
            </g>
          )
        }),
      )}
    </svg>
  )
}
export function Seal({ top, bottom }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className="seal" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="57" fill="#f7e9c9" stroke="#9e814d" />
      <circle
        cx="60"
        cy="60"
        r="53"
        fill="none"
        stroke="#9e814d"
        strokeDasharray="2 3"
      />
      <defs>
        <path id={id + 'a'} d="M18 63a42 42 0 0 1 84 0" />
        <path id={id + 'b'} d="M19 62a41 41 0 0 0 82 0" />
      </defs>
      <g fill="#6a5335" fontFamily="serif" fontSize="10" letterSpacing="2">
        <text>
          <textPath href={'#' + id + 'a'} startOffset="50%" textAnchor="middle">
            {top}
          </textPath>
        </text>
        <text>
          <textPath href={'#' + id + 'b'} startOffset="50%" textAnchor="middle">
            {bottom}
          </textPath>
        </text>
      </g>
      <svg x="35" y="40" width="50" height="37" color="#986a32">
        <Lotus />
      </svg>
      <g fill="#9c7848">
        <circle cx="20" cy="63" r="2" />
        <circle cx="100" cy="63" r="2" />
      </g>
    </svg>
  )
}
export function StoryArt({ kind }) {
  const art = {
    sun: (
      <>
        <circle cx="80" cy="49" r="21" />
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            transform={'rotate(' + i * 30 + ' 80 49)'}
            d="M80 14v8"
          />
        ))}
      </>
    ),
    desk: (
      <>
        <path d="M35 28h65v42H35zM66 70v10m-17 0h37m-61 5h99m-87 0v25m72-25v25M113 45h19v26h-19z" />
        <path d="M50 59l18-20m-7 24l17-20" />
      </>
    ),
    wind: (
      <>
        <path d="M18 52q25-20 54-3t57-11m-97 29q23-17 49-4t41-5M47 33q18-14 37-5t29-7" />
      </>
    ),
    moon: (
      <>
        <path d="M87 18a35 35 0 1 0 22 54A39 39 0 0 1 87 18Z" />
        <path d="m115 24 2 7 7 2-7 2-2 7-2-7-7-2 7-2z" />
      </>
    ),
    leaf: (
      <>
        <path d="M47 90q19-35 61-70Q53 18 48 58t-1 32Zm12-23 1-24m14 8 18-5" />
      </>
    ),
    twist: (
      <>
        <path d="M39 82q31-13 48-47m-31 48q30-10 50-36" />
        <circle cx="87" cy="24" r="8" />
      </>
    ),
  }
  return (
    <svg
      viewBox="0 0 155 115"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {art[kind] || (
        <svg x="32" y="21" width="92" height="66">
          <Lotus />
        </svg>
      )}
      <path d="M15 96q30-5 57 1t66-4m-99 11q30-3 51 0" opacity=".5" />
    </svg>
  )
}

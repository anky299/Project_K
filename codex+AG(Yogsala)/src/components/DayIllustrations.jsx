import React from 'react'

// Coordinates in the same 300 × 180 print frame keep both states registered.
const ink = '#503b30',
  skin = '#b77957',
  cheek = '#a35e49',
  hair = '#49382f'
function Head({ x, y, angle = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <path d="M-5 5l-2 14q5 4 11-1l-1-12" fill={skin} />
      <circle cx="-11" cy="-6" r="7" fill={hair} />
      <path
        d="M-11-4Q-14-18-1-19Q11-20 13-8l3 7-3 1q1 9-5 10Q-1 11-6 3Z"
        fill={skin}
      />
      <path
        d="M-10 4Q-19-11-7-19Q5-26 13-12Q4-12 0-7Q-2-3-6 1l-1 6Z"
        fill={hair}
      />
      <path
        d="M5-5q3 2 5 0m-2 8 3 .2"
        stroke={ink}
        strokeWidth="1.05"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="-4" cy="0" r="2.7" fill={skin} />
      <circle cx="-4" cy="3.3" r="1.3" fill="#f1c675" />
    </g>
  )
}
function Limb({ d, width = 8, color = skin }) {
  return (
    <path
      d={d}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  )
}
function Sun({ x, y, r }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="day-rays" stroke="#cd8d44" strokeWidth="1.3">
        {Array.from({ length: 14 }, (_, i) => (
          <path
            key={i}
            transform={'rotate(' + (i * 360) / 14 + ')'}
            d={`M0 -${r + 5}v-5`}
          />
        ))}
      </g>
      <circle r={r} fill="#f0b45e" />
      <path
        d={`M-${r * 0.7} 4q${r * 0.65} 9 ${r * 1.45} 0`}
        stroke="#e49943"
        fill="none"
      />
    </g>
  )
}
function Plant({ x = 242, y = 152, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M-9-26q8-28 2-51m6 45q10-17 18-27"
        fill="none"
        stroke="#657055"
        strokeWidth="1.6"
      />
      <g fill="#798360">
        <path d="M-4-48Q-24-52-22-67Q-7-65-4-48ZM-5-58q0-20 13-24Q10-66-5-58ZM2-40q-5-17 5-23 6 12-5 23ZM11-49q0-15 13-17-1 14-13 17Z" />
      </g>
      <path d="M-13-29h26L9-4q-8 6-17 0Z" fill="#b9734c" />
      <path d="M-13-26h26m-21 8 1 8m5-9v10" stroke="#e3aa78" fill="none" />
    </g>
  )
}
function Floor({ color = '#debd8f' }) {
  return (
    <>
      <ellipse cx="146" cy="159" rx="114" ry="9" fill={color} opacity=".43" />
      <path
        d="M31 162q43 3 75 1m74 2q28 0 51-3"
        stroke="#997f60"
        strokeWidth="1"
        opacity=".54"
        fill="none"
      />
    </>
  )
}
function Mat({ color = '#b68264' }) {
  return (
    <g>
      <path d="m49 147 170-2 26 13-180 5Z" fill={color} />
      <path
        d="m60 150 157-2m-144 10 155-4"
        stroke="#f5d4a5"
        strokeWidth="1.6"
        opacity=".85"
      />
    </g>
  )
}
function Morning({ relief }) {
  return (
    <>
      <Sun x={64} y={54} r={21} />
      <path
        d="M31 114q18-20 41-13 19-28 40-12"
        fill="none"
        stroke="#caa77b"
        opacity=".58"
      />
      <Floor />
      <Mat />
      <Plant x={237} y={151} scale={0.69} />
      <g className="day-person">
        {relief ? (
          <>
            <Limb
              d="M145 106q-5 24-14 43l-10 6m24-48 13 41 12 5"
              color="#665941"
              width={11}
            />
            <Limb d="M139 62q-16-12-24-25l-7-14m37 38q10-20 8-35l-3-11" />
            <path
              d="M138 56q-12 10-9 26l2 27q11 6 25-1l-6-31-4-18Z"
              fill="#c0734c"
            />
            <Head x={140} y={45} angle={-15} />
          </>
        ) : (
          <>
            <path d="M87 113h71v9H88Z" fill="#b18259" />
            <path
              d="m94 120-5 32m59-33 5 32"
              stroke="#96704c"
              strokeWidth="4"
            />
            <Limb
              d="M127 106q19 9 34 9l-1 31 11 5m-42-46q7 15 15 18l-8 26 9 4"
              color="#65704d"
              width={12}
            />
            <path
              d="M137 63q-21 5-23 29l1 19q12 7 28 4l-3-24 10-19Z"
              fill="#c68055"
            />
            <path
              d="M126 83q-6 13-5 22m5 2 11 2"
              fill="none"
              stroke="#9d593b"
              strokeWidth="1.2"
            />
            <Limb d="M143 76q7 11 15 18l-3-21" width={7} />
            <Limb d="M137 78q-1 17 8 28l15 4" width={8} />
            <Head x={151} y={59} angle={23} />
          </>
        )}
      </g>
    </>
  )
}
function Desk({ relief }) {
  return (
    <>
      <g fill="none" stroke="#ad9878" strokeWidth="1.3">
        <path d="M154 31h66v55h-66zM187 31v55m-33-28h66" />
        <path d="m158 73 23-26m-9 34 13-15" opacity=".5" />
      </g>
      <Floor />
      <path d="M90 104h56v12H90Zm-3-20q7-3 12 0l5 27H93Z" fill="#a9835c" />
      <path d="m98 115-6 36m44-36 6 36" stroke="#856b4e" strokeWidth="4" />
      <Limb
        d="M114 102q18 7 31 8l4 37 12 4m-45-47q12 13 19 16l-4 28 9 4"
        color="#77754f"
        width={11}
      />
      <g className="day-person">
        {relief ? (
          <>
            <path
              d="M111 62q-12 9-8 25l2 19q12 6 23 1l-5-25-3-19Z"
              fill="#c07753"
            />
            <Limb d="M111 73q-10 12-22 19l-2-9m34-12q13 18 19 22l-12 10" />
            <Head x={113} y={50} angle={-7} />
          </>
        ) : (
          <>
            <path
              d="M139 66q-20-3-31 20l-5 21q11 5 25 3l4-21 12-13Z"
              fill="#be7752"
            />
            <path d="M115 96q4-16 14-21" stroke="#9b573f" fill="none" />
            <Limb d="M139 77q9 12 15 20l22 1m-42-19q5 14 13 22l25 1" />
            <Head x={148} y={58} angle={29} />
          </>
        )}
      </g>
      <path d="M151 103h88v6h-88Z" fill="#956947" />
      <path
        d="m157 108-4 45m78-45 5 45"
        fill="none"
        stroke="#8f6d4d"
        strokeWidth="4"
      />
      <path d="m179 100 8-26h35l-9 27Z" fill="#738476" />
      <path d="m169 101 45 0" stroke="#505d52" strokeWidth="3" />
      <circle cx="202" cy="87" r="2" fill="#d2d2b5" />
      <path d="M225 94h6v7h-6z" fill="#b85f3d" />
    </>
  )
}
function Seated({ relief }) {
  return (
    <>
      <Sun x={219} y={52} r={20} />
      <Floor />
      <Mat color="#899577" />
      <g className="day-person">
        <path
          d="M133 118q-12 3-32 17-13 9-6 14 17 9 45 2 33 6 53-5 5-9-13-15l-23-13Z"
          fill="#ab765a"
        />
        <path
          d="m105 143 30 3 39-9m-29 10 21 1"
          stroke="#80583e"
          fill="none"
          strokeWidth="1.6"
        />
        <path d="M127 146q-5 0-9 4 14 2 23-1l11-5Z" fill={skin} />
        <path
          d={
            relief
              ? 'M141 71q-9 6-12 19l-5 32q19 7 37 0l-5-30-7-20Z'
              : 'M141 77q-12 3-15 21l-1 24q18 6 35 0l-4-24-8-19Z'
          }
          fill="#698064"
        />
        <Head
          x={relief ? 142 : 149}
          y={relief ? 58 : 67}
          angle={relief ? -3 : 19}
        />
        <Limb
          d={
            relief
              ? 'M134 85q-8 21-17 30l-17 12m52-42q8 20 17 29l15 10'
              : 'M131 89q-4 18-6 23l17-20m10-3q6 15 6 28l-15 9'
          }
        />
      </g>
      <g className="day-air" fill="none" stroke="#879674" strokeWidth="1.4">
        <path d="M60 87q13-10 28-3t24-3m-42 16q11-6 21-2m80-20q10-7 19-3" />
      </g>
    </>
  )
}
function Evening({ relief }) {
  return (
    <>
      <g stroke="#ab7867" fill="none" opacity=".65">
        <path d="M45 101V54q0-29 24-29t24 29v47ZM69 28v74M45 68h49" />
      </g>
      <circle cx="74" cy="57" r="12" fill="#e49c79" />
      <Floor />
      <Mat color="#997b77" />
      <Plant x={239} y={150} scale={0.64} />
      <g className="day-person">
        {relief ? (
          <>
            <Limb d="M121 133q31-1 53 5l28 2 6-7" color="#7a655c" width={13} />
            <path
              d="M112 132q0-35 23-46 11-4 16 1l-7 17q-15 7-11 27Z"
              fill="#ad6e62"
            />
            <Head x={157} y={90} angle={61} />
            <Limb d="M139 98q14 12 25 17l29 15" />
            <path d="M165 133q2-15 14-14t17 17Z" fill="#899676" />
          </>
        ) : (
          <>
            <path
              d="M105 124q-15 7-15 16 6 12 27 10l31-9 26 4 7-5-33-12-26 4Z"
              fill="#7a655c"
            />
            <path
              d="M128 71q-20 6-24 32l-3 25q12 7 27 5l-1-24 14-24Z"
              fill="#b6786c"
            />
            <Head x={137} y={64} angle={23} />
            <Limb d="M129 85q4 16 14 24l22-6m-43-15q-2 15 7 27l22-3" />
            <path d="M169 108q12-4 20 1l6 32-32 1Z" fill="#a5865f" />
            <path
              d="M172 111q-1-18 7-19 8 0 8 18"
              stroke="#83654e"
              strokeWidth="2"
              fill="none"
            />
          </>
        )}
      </g>
    </>
  )
}
function Night({ relief }) {
  return (
    <>
      <path d="M196 22q-22 28 14 33-16 10-28-2-14-21 14-31Z" fill="#dfb86d" />
      <g className="day-stars" fill="#af8c52">
        <path d="m227 30 2 5 5 2-5 2-2 5-2-5-5-2 5-2ZM79 58l2 4 4 2-4 1-2 4-1-4-4-1 4-2Z" />
        <circle cx="173" cy="34" r="2" />
        <circle cx="211" cy="72" r="2" />
      </g>
      <Floor />
      <Mat color="#a79c99" />
      <g className="day-person">
        {relief ? (
          <>
            <path d="M80 136q-10-7-23-5-6 3-4 9l30 5Z" fill="#d9bd96" />
            <Head x={81} y={130} angle={-79} />
            <path d="M91 133q16-11 34-7l23 6-4 13-47-2Z" fill="#8a777d" />
            <Limb d="M100 136q10 9 27 9l25 3" />
            <Limb d="M144 138q28 0 45 4l28-2" color="#79765f" width={13} />
            <Limb d="m215 141 10 1 6-5" width={6} />
          </>
        ) : (
          <>
            <path d="M89 134q-13-8-29-2l-4 10 35 2Z" fill="#dfc29d" />
            <Head x={86} y={124} angle={-68} />
            <path d="M94 123q20-10 37 0l17 9-5 13-44-6Z" fill="#927f86" />
            <Limb d="M107 127q14-7 21-12l-12-11m-17 24q9 10 19 11l18-7" />
            <Limb
              d="M143 135q16-18 28-32l22 33 18 5m-65-5 23-13 22 18 17 3"
              color="#807b62"
              width={12}
            />
          </>
        )}
      </g>
    </>
  )
}
const illustrations = [Morning, Desk, Seated, Evening, Night]
export function ScenePrint({ index }) {
  const Art = illustrations[index]
  return (
    <svg className="scene-print" viewBox="22 9 242 159" aria-hidden="true">
      <g className="before-practice">
        <Art relief={false} />
      </g>
      <g className="after-practice">
        <Art relief />
      </g>
    </svg>
  )
}

// Joint positions define the seven side-view silhouettes in the sun salutation.
const sequence = [
  [
    [114, 41],
    [113, 65],
    [112, 114],
    [109, 149],
    [108, 186],
    [119, 186],
    [107, 92],
    [110, 119],
  ],
  [
    [115, 40],
    [112, 64],
    [109, 113],
    [108, 150],
    [108, 186],
    [120, 186],
    [99, 38],
    [100, 11],
  ],
  [
    [137, 133],
    [139, 111],
    [106, 100],
    [104, 145],
    [102, 185],
    [114, 186],
    [136, 148],
    [132, 180],
  ],
  [
    [145, 80],
    [137, 101],
    [109, 128],
    [142, 130],
    [142, 178],
    [156, 179],
    [148, 135],
    [151, 178],
  ],
  [
    [159, 101],
    [145, 112],
    [95, 130],
    [62, 144],
    [26, 160],
    [20, 168],
    [149, 143],
    [153, 173],
  ],
  [
    [154, 91],
    [143, 110],
    [112, 155],
    [72, 160],
    [34, 161],
    [24, 166],
    [151, 138],
    [153, 167],
  ],
  [
    [148, 135],
    [134, 122],
    [99, 80],
    [78, 119],
    [49, 162],
    [38, 165],
    [155, 146],
    [172, 168],
  ],
]
// Trace the outline along anatomical landmarks. The widths narrow at wrists
// and ankles and broaden through the rib cage, hips and upper thighs.
function outline(points, widths) {
  const sides = [1, -1].map((sign) =>
    points.map(([x, y], i) => {
      const a = points[Math.max(0, i - 1)],
        b = points[Math.min(points.length - 1, i + 1)]
      const dx = b[0] - a[0],
        dy = b[1] - a[1],
        len = Math.hypot(dx, dy) || 1
      return [
        x - ((sign * dy) / len) * widths[i],
        y + ((sign * dx) / len) * widths[i],
      ]
    }),
  )
  const border = [...sides[0], ...sides[1].reverse()]
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2].join(' ')
  return (
    'M' +
    mid(border.at(-1), border[0]) +
    border
      .map(
        (v, i) =>
          ' Q' + v.join(' ') + ' ' + mid(v, border[(i + 1) % border.length]),
      )
      .join('') +
    'Z'
  )
}
const offset = (p, x, y) => [p[0] + x, p[1] + y]
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
export function Salutation({ index }) {
  const [head, shoulder, hip, knee, ankle, toe, elbow, hand] = sequence[index]
  const ang = [0, -12, 98, 6, 40, -4, 75][index]
  const backLeg =
    index === 3
      ? [
          [110, 128],
          [73, 153],
          [42, 174],
          [25, 178],
        ]
      : [
          offset(hip, 5, 0),
          offset(knee, 7, -1),
          offset(ankle, 10, -2),
          offset(toe, 11, -3),
        ]
  const backElbow = index === 1 ? [126, 37] : offset(elbow, 10, -5)
  const backHand = index === 1 ? [128, 8] : offset(hand, 12, -6)
  return (
    <g fill="currentColor" stroke="none">
      <path d={outline(backLeg, [8, 5.3, 3.4, 2.2])} />
      <path
        d={outline(
          [shoulder, mix(shoulder, backElbow, 0.45), backElbow, backHand],
          [4.5, 4, 3.4, 2.3],
        )}
      />
      <path
        d={outline(
          [hip, mix(hip, knee, 0.32), knee, mix(knee, ankle, 0.35), ankle, toe],
          [10, 8.7, 5.4, 5.8, 3.2, 2.3],
        )}
      />
      <path
        d={outline(
          [
            mix(head, shoulder, 0.45),
            shoulder,
            mix(shoulder, hip, 0.32),
            mix(shoulder, hip, 0.7),
            hip,
            mix(hip, knee, 0.16),
          ],
          [4.2, 9.1, 11, 8.2, 11, 8.4],
        )}
      />
      <path
        d={outline(
          [
            shoulder,
            mix(shoulder, elbow, 0.4),
            elbow,
            mix(elbow, hand, 0.35),
            hand,
            offset(hand, index === 0 ? 1 : 2, index === 1 ? -5 : 4),
          ],
          [5.6, 4.5, 3.2, 3.7, 2.1, 1.9],
        )}
      />
      <g transform={`translate(${head.join(' ')}) rotate(${ang})`}>
        <path d="M-8 2Q-12-7-7-12Q1-18 7-11Q11-8 9-3l3 5-3 1q0 7-4 8Q-2 12-6 6Z" />
        <ellipse cx="-8" cy="-8" rx="5.7" ry="5.1" />
      </g>
    </g>
  )
}

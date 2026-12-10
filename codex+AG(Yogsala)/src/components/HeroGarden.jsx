import React, { useEffect, useRef, useSyncExternalStore } from 'react'
import { useReducedMotion } from '../utils/motion'

const desktopQuery = '(min-width: 1024px)'
function subscribeDesktop(notify) {
  const query = matchMedia(desktopQuery)
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}
const around = (count, draw) =>
  Array.from({ length: count }, (_, i) => (
    <g key={i} transform={'rotate(' + (i * 360) / count + ')'}>
      {draw(i)}
    </g>
  ))

function FlowerDefinitions() {
  return (
    <defs>
      <linearGradient
        id="garden-leaf"
        x2="1"
        y2="1"
        gradientUnits="objectBoundingBox"
      >
        <stop stopColor="#304f36" />
        <stop offset=".58" stopColor="#647b43" />
        <stop offset="1" stopColor="#94a258" />
      </linearGradient>
      <linearGradient id="garden-petal" x1="0" y1="1" x2=".3" y2="0">
        <stop stopColor="#a64110" />
        <stop offset=".48" stopColor="#dc7014" />
        <stop offset=".84" stopColor="#f5a425" />
        <stop offset="1" stopColor="#ffd163" />
      </linearGradient>
      <linearGradient id="jasmine-petal" x1="0" y1="1" x2=".4" y2="0">
        <stop stopColor="#c9bb83" />
        <stop offset=".5" stopColor="#fff6d6" />
        <stop offset="1" stopColor="#fffdf1" />
      </linearGradient>
      <g id="vine-leaf">
        <path
          d="M0 0C-9-7-16-12-16-24l2 1-3-8 3 1-2-7 3 1-1-6 3 2 1-8C4-40 13-27 11-17Q10-8 0 0Z"
          fill="url(#garden-leaf)"
          stroke="#48603c"
          strokeWidth=".85"
        />
        <g fill="none" stroke="#c7bd76" strokeWidth=".8" opacity=".86">
          <path d="M0-1Q0-21-9-46M-1-9l-8-6m7 0 7-9m-9 2-7-7m6 1 5-8" />
        </g>
      </g>
      <g id="vine-frond" fill="none" stroke="#536a3b" strokeLinecap="round">
        <path d="M0 0Q7-24 0-50" />
        {[0, 1, 2].map((i) => (
          <g
            key={i}
            transform={
              'translate(0 ' + -i * 10 + ') scale(' + (1 - i * 0.16) + ')'
            }
          >
            <path d="M3-13Q-13-13-18-33Q-3-30 3-13Z" fill="#70864b" />
            <path d="M4-18Q20-23 21-38Q8-34 4-18Z" fill="#889752" />
          </g>
        ))}
        <path d="M1-41q-10-12-5-25 10 11 5 25Z" fill="#758d4a" />
      </g>
      <g id="vine-marigold">
        {[
          { count: 16, scale: 1 },
          { count: 14, scale: 0.78 },
          { count: 11, scale: 0.54 },
          { count: 8, scale: 0.32 },
        ].map(({ count, scale }, ring) => (
          <g
            key={ring}
            transform={'rotate(' + ring * 17 + ') scale(' + scale + ')'}
          >
            {around(count, (i) => (
              <g transform={'scale(1 ' + (1 + 0.055 * Math.sin(i * 2.4)) + ')'}>
                <path
                  d="M-1 1C-4-9-13-12-11-23q0-5 4-6 0-5 5-4 4-4 7 1 5-1 6 4 4 3 1 9Q6-9 1 1Z"
                  fill="url(#garden-petal)"
                  stroke="#b65b17"
                  strokeWidth=".75"
                />
                <path
                  d="M-1-7q-7-10-6-18m8 13q5-10 4-16"
                  fill="none"
                  stroke="#f8c35e"
                  strokeWidth="1"
                  opacity=".8"
                />
              </g>
            ))}
          </g>
        ))}
        <circle r="4" fill="#e59420" />
        <circle cx="-1" cy="-1" r="1.6" fill="#ffe097" />
      </g>
      <g id="vine-jasmine">
        {around(5, () => (
          <g>
            <path
              d="M0 0C-6-3-12-12-9-21q1-3 4-1C4-18 7-8 0 0Z"
              fill="url(#jasmine-petal)"
              stroke="#aaa476"
              strokeWidth=".85"
            />
            <path
              d="M0-2Q-3-13-7-18"
              fill="none"
              stroke="#d8ce9e"
              strokeWidth=".8"
            />
          </g>
        ))}
        <circle r="3.3" fill="#d99e30" />
        <circle cx="-.8" cy="-.9" r="1.3" fill="#ffe18e" />
      </g>
    </defs>
  )
}
function Sprigs({ items, kind }) {
  return items.map(([x, y, r, s], i) => (
    <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <use
        href={'#vine-' + kind}
        className={kind === 'jasmine' ? 'opening-flower' : undefined}
      />
    </g>
  ))
}
function Vine() {
  return (
    <div className="vine-border" aria-hidden="true">
      <svg className="vine-definitions" width="0" height="0">
        <FlowerDefinitions />
      </svg>
      <svg
        className="vine-drawing tall-vine"
        viewBox="0 0 200 680"
        preserveAspectRatio="xMinYMid slice"
        fill="none"
      >
        <g data-vine-layer="back" opacity=".62">
          <g stroke="#879464" strokeWidth="2">
            <path d="M-8 655C-18 575 82 488 46 409S-8 284 37 199 79 61 50-32" />
            <path d="M25 496Q41 457 82 448M37 198Q55 136 115 111M12 306Q38 295 66 265" />
          </g>
          <Sprigs
            kind="leaf"
            items={[
              [20, 537, 22, 0.8],
              [37, 493, -42, 0.7],
              [74, 451, 56, 0.77],
              [46, 414, 22, 0.6],
              [21, 364, -50, 0.8],
              [60, 272, 33, 0.65],
              [35, 201, -55, 0.8],
              [73, 142, -14, 0.65],
              [106, 117, 53, 0.62],
              [63, 87, 44, 0.7],
              [57, 18, -45, 0.8],
            ]}
          />
        </g>
        <g data-vine-layer="mid">
          <g stroke="#546739" strokeLinecap="round">
            <path
              strokeWidth="3.6"
              d="M-20 731C-12 630 92 576 75 504S-6 425 32 342 109 257 75 174 14 85 34-21"
            />
            <path
              strokeWidth="1.8"
              d="M75 525Q124 475 133 431M29 442Q13 405-8 391M36 335Q98 331 121 297M80 254Q105 219 139 213M67 156Q88 122 100 92M27 52Q61 42 78 14"
            />
            <path
              strokeWidth="1.4"
              d="M126 453q27-17 34-35m-39 58q25-8 47-6M100 225q1-30-9-43M87 125q32-2 41-25"
            />
          </g>
          <Sprigs
            kind="leaf"
            items={[
              [23, 624, -23, 0.88],
              [62, 572, 54, 1.04],
              [74, 549, -40, 0.84],
              [97, 493, 80, 0.87],
              [123, 458, -4, 0.74],
              [145, 470, 61, 0.6],
              [53, 469, -41, 0.93],
              [21, 418, 36, 0.76],
              [22, 377, -45, 0.92],
              [47, 324, 49, 0.79],
              [95, 320, 35, 0.75],
              [73, 279, -32, 0.74],
              [80, 248, 55, 0.95],
              [108, 224, 41, 0.64],
              [76, 184, -47, 0.82],
              [71, 145, 28, 0.81],
              [45, 116, -34, 0.81],
              [88, 122, 65, 0.6],
              [26, 60, -42, 0.95],
              [48, 42, 56, 0.82],
              [34, 9, 29, 0.65],
            ]}
          />
          <Sprigs
            kind="jasmine"
            items={[
              [135, 426, 15, 0.73],
              [162, 414, 36, 0.64],
              [169, 468, 62, 0.68],
              [143, 212, -12, 0.8],
              [94, 179, -35, 0.58],
              [128, 98, 18, 0.65],
              [99, 89, -20, 0.75],
              [80, 12, 30, 0.6],
            ]}
          />
        </g>
        <g data-vine-layer="front">
          <g stroke="#536439" strokeLinecap="round">
            <path
              strokeWidth="3.3"
              d="M-15 694Q42 652 38 591C34 535-3 512 7 462S65 389 60 331 10 216 28 162 65 90 54 33"
            />
            <path
              strokeWidth="2"
              d="M32 633Q63 613 89 606M31 555Q56 548 71 524M18 440Q43 414 77 416M58 360Q96 348 111 325M42 269Q74 261 91 237M24 191Q58 163 68 144M43 117Q88 99 95 68M57 71Q32 40 13 36"
            />
          </g>
          <Sprigs
            kind="frond"
            items={[
              [34, 625, -61, 0.83],
              [65, 617, 67, 0.65],
              [26, 545, -20, 0.69],
              [5, 488, 38, 0.95],
              [48, 417, 66, 0.8],
              [58, 374, -34, 0.77],
              [89, 343, 82, 0.57],
              [50, 294, -40, 0.92],
              [57, 260, 49, 0.74],
              [23, 213, -16, 0.73],
              [48, 166, 65, 0.63],
              [44, 118, -47, 0.84],
              [74, 96, 56, 0.7],
              [55, 63, 11, 0.65],
              [27, 46, -49, 0.63],
            ]}
          />
          <Sprigs
            kind="marigold"
            items={[
              [93, 605, 25, 0.89],
              [73, 522, -19, 0.63],
              [81, 414, -13, 0.99],
              [110, 323, 20, 0.61],
              [92, 235, -21, 0.92],
              [70, 141, 43, 0.62],
              [98, 64, 24, 0.94],
              [11, 31, -12, 0.66],
            ]}
          />
          <Sprigs
            kind="jasmine"
            items={[
              [8, 494, 29, 0.67],
              [28, 475, -15, 0.58],
              [11, 461, 52, 0.5],
              [34, 297, 39, 0.6],
              [12, 280, -8, 0.55],
              [48, 93, 12, 0.55],
            ]}
          />
        </g>
      </svg>
      <svg
        className="vine-drawing pocket-vine"
        viewBox="0 0 34 760"
        preserveAspectRatio="xMinYMin meet"
        fill="none"
      >
        <g data-vine-layer="back" stroke="#809064" opacity=".74">
          <path d="M-2 730Q2 649 8 607T4 518Q-8 485 3 447T6 376Q-2 340 4 310T0 230Q-4 199 4 163T1 88Q-3 47 8 0" />
          <Sprigs
            kind="leaf"
            items={[
              [2, 703, 40, 0.28],
              [3, 643, 63, 0.29],
              [4, 521, 18, 0.27],
              [3, 455, 62, 0.35],
              [4, 311, 42, 0.3],
              [4, 189, 48, 0.28],
              [5, 53, 33, 0.36],
            ]}
          />
        </g>
        <g data-vine-layer="mid">
          <path
            d="M-4 672Q17 648 8 607T10 516Q20 487 6 449T9 383Q19 350 5 322T7 248Q14 221 6 192T13 118Q23 88 4 56T13-10"
            stroke="#556b3e"
            strokeWidth="1.35"
          />
          <Sprigs
            kind="frond"
            items={[
              [6, 618, 40, 0.27],
              [8, 523, 46, 0.28],
              [7, 454, -25, 0.26],
              [9, 387, 43, 0.28],
              [4, 317, 47, 0.3],
              [6, 250, -42, 0.24],
              [8, 196, 47, 0.28],
              [11, 124, 49, 0.25],
              [12, 78, -30, 0.25],
              [7, 38, 35, 0.36],
            ]}
          />
        </g>
        <g data-vine-layer="front">
          <Sprigs
            kind="marigold"
            items={[
              [12, 596, -12, 0.38],
              [7, 478, 16, 0.31],
              [12, 367, -14, 0.4],
              [8, 272, 8, 0.26],
              [13, 163, 20, 0.38],
              [10, 66, 18, 0.35],
              [14, 5, 14, 0.31],
            ]}
          />
          <Sprigs
            kind="jasmine"
            items={[
              [10, 557, 8, 0.32],
              [17, 548, 35, 0.27],
              [8, 429, 10, 0.31],
              [15, 418, -19, 0.25],
              [8, 336, 18, 0.28],
              [11, 217, 25, 0.34],
              [18, 209, -5, 0.24],
              [13, 103, 17, 0.3],
              [18, 94, 40, 0.25],
              [9, 30, 15, 0.28],
            ]}
          />
        </g>
      </svg>
    </div>
  )
}
function Mandala() {
  return (
    <div className="mandala-field" aria-hidden="true">
      <div className="mandala-position">
        <div className="mandala-drift">
          <svg
            className="dawn-mandala"
            viewBox="-320 -320 640 640"
            fill="none"
            strokeWidth="1.25"
            strokeLinejoin="round"
          >
            <defs>
              <g id="ring-ray">
                <path d="M-13-269Q-17-285 0-304Q17-285 13-269Q0-279-13-269Z M0-275v-22" />
                <circle cy="-309" r="1.6" />
              </g>
              <g id="ring-lamp">
                <path d="M-10-238Q0-225 10-238Q0-234-10-238ZM0-239Q-6-245 1-254Q7-244 0-239Z" />
              </g>
              <g id="ring-lotus">
                <path d="M0-121C-29-139-32-168 0-203C32-168 29-139 0-121ZM0-134Q-18-159 0-185Q18-159 0-134Z" />
              </g>
              <g id="ring-heart">
                <path d="M0-28Q-22-44-13-73Q-4-86 0-102Q8-82 15-72Q24-50 0-28ZM0-37Q-9-57 0-77Q10-59 0-37Z" />
              </g>
            </defs>
            <g className="mandala-outer" stroke="#B4232A" opacity=".33">
              <circle r="313" />
              <circle r="271" />
              <circle r="264" />
              {around(48, () => (
                <use href="#ring-ray" />
              ))}
            </g>
            <g className="mandala-middle" stroke="#b4232a" opacity=".39">
              <circle r="225" />
              <circle r="221" />
              {around(36, () => (
                <use href="#ring-lamp" />
              ))}
              {around(36, () => (
                <path d="M0-219l19 10-19 8-19-8Z" />
              ))}
            </g>
            <g className="mandala-middle" stroke="#F5A623" opacity=".45">
              <circle r="204" />
              <circle r="123" />
              <circle r="117" />
              {around(24, () => (
                <use href="#ring-lotus" />
              ))}
            </g>
            <g stroke="#3e5c3a" opacity=".3">
              {around(36, () => (
                <g>
                  <circle cy="-110" r="1.6" />
                  <path d="M0-105v-4" />
                </g>
              ))}
            </g>
            <g className="mandala-heart" stroke="#b4232a" opacity=".43">
              {around(12, () => (
                <use href="#ring-heart" />
              ))}
              <circle r="27" />
              <circle r="21" />
              {around(12, () => (
                <path d="M0-8Q-7-15 0-20Q7-15 0-8Z" />
              ))}
              <circle r="6" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  )
}

export default function HeroGarden() {
  const root = useRef(null),
    reduce = useReducedMotion()
  const wide = useSyncExternalStore(
    subscribeDesktop,
    () => matchMedia(desktopQuery).matches,
    () => false,
  )
  useEffect(() => {
    if (reduce) return
    const element = root.current,
      hero = element.closest('.hero')
    let cleanup,
      cancelled = false
    import('gsap').then(({ gsap }) => {
      if (cancelled) return
      const moving = [],
        drift = element.querySelector('.mandala-drift')
      const context = gsap.context(() => {
        element
          .querySelectorAll('[data-vine-layer]')
          .forEach((layer, i) =>
            moving.push(
              gsap.fromTo(
                layer,
                { rotation: -0.45 * ((i % 3) + 1) },
                {
                  rotation: 0.45 * ((i % 3) + 1),
                  svgOrigin: layer.closest('.pocket-vine') ? '0 300' : '0 610',
                  duration: 8 - (i % 3) * 1.6,
                  repeat: -1,
                  yoyo: true,
                  ease: 'sine.inOut',
                  paused: true,
                },
              ),
            ),
          )
        moving.push(
          gsap.fromTo(
            '.opening-flower',
            { scale: 0.82 },
            {
              scale: 1.04,
              transformOrigin: '50% 50%',
              duration: 5.5,
              stagger: 0.25,
              yoyo: true,
              repeat: -1,
              ease: 'sine.inOut',
              paused: true,
            },
          ),
        )
        if (drift) {
          for (const [target, rotation, duration] of [
            ['.mandala-outer', 360, 120],
            ['.mandala-middle', -360, 80],
          ])
            moving.push(
              gsap.to(target, {
                rotation,
                svgOrigin: '0 0',
                duration,
                repeat: -1,
                ease: 'none',
                paused: true,
              }),
            )
          moving.push(
            gsap.fromTo(
              '.mandala-heart',
              { scale: 0.96 },
              {
                scale: 1.04,
                svgOrigin: '0 0',
                duration: 6,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
                paused: true,
              },
            ),
          )
        }
      }, element)
      let visible = false
      const xTo =
          drift &&
          gsap.quickTo(drift, 'x', { duration: 0.65, ease: 'power2.out' }),
        yTo =
          drift &&
          gsap.quickTo(drift, 'y', { duration: 0.65, ease: 'power2.out' })
      function sync() {
        const paused = !visible || document.hidden
        moving.forEach((tween) => tween.paused(paused))
        if (paused) {
          xTo?.tween.pause()
          yTo?.tween.pause()
        }
      }
      function move(e) {
        if (!xTo || !visible || document.hidden || e.pointerType === 'touch')
          return
        const b = hero.getBoundingClientRect()
        xTo(
          gsap.utils.clamp(
            -12,
            12,
            (0.5 - (e.clientX - b.left) / b.width) * 24,
          ),
        )
        yTo(
          gsap.utils.clamp(
            -12,
            12,
            (0.5 - (e.clientY - b.top) / b.height) * 24,
          ),
        )
      }
      function reset() {
        if (visible && !document.hidden) {
          xTo?.(0)
          yTo?.(0)
        }
      }
      const observer = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting
        sync()
      })
      observer.observe(hero)
      document.addEventListener('visibilitychange', sync)
      hero.addEventListener('pointermove', move)
      hero.addEventListener('pointerleave', reset)
      cleanup = () => {
        observer.disconnect()
        document.removeEventListener('visibilitychange', sync)
        hero.removeEventListener('pointermove', move)
        hero.removeEventListener('pointerleave', reset)
        xTo?.tween.kill()
        yTo?.tween.kill()
        context.revert()
        if (drift) drift.style.transform = ''
      }
    })
    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [wide, reduce])
  return (
    <div className="hero-garden" ref={root} aria-hidden="true">
      {wide && <Mandala />}
      <Vine />
    </div>
  )
}

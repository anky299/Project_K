import React, { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLang } from '../utils/lang'
import { useScrollEngine } from '../utils/scroll'
gsap.registerPlugin(ScrollTrigger)
export default function ScrollSystems() {
  const ref = useRef(null),
    { lang } = useLang(),
    { refresh } = useScrollEngine()
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const sheet = ref.current,
        path = sheet.querySelector('path'),
        main = document.querySelector('main')
      const setThread = () => {
        const m = main.getBoundingClientRect(),
          d = document.querySelector('.incense').getBoundingClientRect(),
          w = m.width,
          h = m.height,
          startY = d.top - m.top + d.height * 0.13,
          startX = d.left + d.width * 0.33
        sheet.setAttribute('viewBox', `0 0 ${w} ${h}`)
        const heroEnd =
          document.querySelector('#home').getBoundingClientRect().bottom - m.top
        let line = `M${startX} ${startY} Q${w * 0.015} ${startY + 20},${w * 0.02} ${heroEnd} C${w * 0.02} ${heroEnd + 50},${w * 0.97} ${heroEnd + 60},${w * 0.97} ${heroEnd + 150}`
        let y = heroEnd + 150,
          x = w * 0.97
        for (const [i, section] of Array.from(
          document.querySelectorAll('main>section:not(#home)'),
        ).entries()) {
          const rect = section.getBoundingClientRect(),
            end = rect.bottom - m.top - 20
          const target = w < 768 ? w * 0.98 : i % 2 ? w * 0.97 : w * 0.025
          line += ` C${x} ${y + (end - y) * 0.7},${target} ${end - 75},${target} ${end}`
          x = target
          y = end
        }
        path.setAttribute('d', line)
        path.style.strokeDasharray = '1 1'
      }
      setThread()
      const resize = new ResizeObserver(() => {
        setThread()
      })
      resize.observe(main)
      gsap.fromTo(
        path,
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: main,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        },
      )
      const bg = gsap.timeline({
        scrollTrigger: {
          trigger: main,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      })
      bg.to(document.body, { backgroundColor: '#fff0cc' })
        .to(document.body, { backgroundColor: '#f4debd' })
        .to(document.body, { backgroundColor: '#e6caa5' })
      gsap.to('.photo-crop img', {
        yPercent: 3,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
      return () => {
        resize.disconnect()
      }
    })
    return () => media.revert()
  }, [lang, refresh])
  return (
    <svg
      ref={ref}
      className="smoke-thread"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="thread-ink"
          x2="0"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <stop stopColor="#a78455" />
          <stop offset=".84" stopColor="#b99561" />
          <stop offset="1" stopColor="#b99561" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        pathLength="1"
        fill="none"
        stroke="url(#thread-ink)"
        strokeWidth="1.1"
      />
    </svg>
  )
}

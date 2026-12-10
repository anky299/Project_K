import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const clamp = gsap.utils.clamp(0, 1)
export function useTeacherMotion(section, wide, reduced, lang) {
  const counted = useRef(0)
  useLayoutEffect(() => {
    const el = section.current
    const all = (s) => [...el.querySelectorAll(s)],
      one = (s) => el.querySelector(s)
    // The thread joins the incoming night edge to the chapters, then passes
    // outside the quotation and ends at the training seals.
    function measureThread() {
      const box = el.getBoundingClientRect(),
        w = box.width
      const timeline = one('.teacher-thread').getBoundingClientRect()
      const record = one('.teacher-record').getBoundingClientRect()
      const x = timeline.left - box.left + timeline.width / 2,
        y = timeline.top - box.top
      const bottom = timeline.bottom - box.top,
        end = record.top - box.top - 12
      const margin = wide ? w * 0.055 : w * 0.035
      one('.teacher-smoke path').setAttribute(
        'd',
        `M${margin} 0 C${margin * 0.1} ${y * 0.34},${margin * 0.3} ${y * 0.52},${margin} ${y * 0.6} S${x * 0.9} ${y * 0.44},${x} ${y} M${x} ${bottom} C${x} ${bottom + 65},${w * 0.93} ${bottom + 30},${w - margin} ${(bottom + end) / 2} S${w * 0.64} ${end - 18},${w * 0.5} ${end}`,
      )
    }
    const geometry = new ResizeObserver(measureThread)
    geometry.observe(el)
    geometry.observe(one('.teacher-chapters'))
    measureThread()
    all('.teacher-method svg :is(path,line,polyline,circle)').forEach((n) =>
      n.setAttribute('pathLength', '1'),
    )
    const locale = lang === 'hi' ? 'hi-IN-u-nu-deva' : 'en'
    const values = all('.teacher-value'),
      arcs = all('.teacher-arc path')
    const drawTotals = (p) =>
      values.forEach((node, i) => {
        node.textContent =
          Math.round(Number(node.dataset.goal) * p).toLocaleString(locale) + '+'
        arcs[i].style.strokeDashoffset = 1 - p
      })
    if (reduced) {
      counted.current = 1
      drawTotals(1)
      return () => geometry.disconnect()
    }
    gsap.registerPlugin(ScrollTrigger)
    let visible = false,
      counterTween,
      countVisible = false
    const sky = all('.teacher-sky i'),
      stage = one('.teacher-stage'),
      layers = [
        one('.teacher-sun-track'),
        one('.teacher-beams'),
        one('.teacher-wheel'),
        one('.teacher-flowers'),
      ]
    const highContrast = one('.teacher-story')
    function sunrise(p) {
      sky.forEach((node, i) => {
        node.style.opacity = clamp(p * 3 - i)
      })
      el.dataset.light = String(p >= 0.33)
      // Ink switches over a local paper or dark wash during the rose transition.
      highContrast.style.setProperty(
        '--wash',
        clamp(1 - Math.abs(p - 0.33) * 4.3) * 0.98,
      )
      layers.forEach((node, i) => {
        if (node)
          node.style.transform =
            'translateY(' + (1 - p) * [88, 26, 34, 12][i] + 'px)'
      })
    }
    let dawn, quote, rotateX, rotateY
    const words = all('.teacher-word'),
      underline = one('.teacher-quotation svg path')
    function drawQuote(p) {
      words.forEach((word, i) => {
        const progress = clamp(p * (words.length + 1) - i)
        word.style.opacity = 0.94 + 0.06 * progress
        word.style.transform = 'translateY(' + (1 - progress) * 7 + 'px)'
      })
      underline.style.strokeDashoffset = 1 - p
    }
    function entering(entry) {
      if (entry.isIntersecting) entry.target.classList.add('teacher-arrived')
    }
    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (visible && !document.hidden) entering(entry)
        }),
      { threshold: 0.15 },
    )
    const reveal = all(
      '.teacher-chapter,.teacher-stamp-slot,.teacher-method,.teacher-figure',
    )
    reveal.forEach((node) => revealObserver.observe(node))
    const run = () => visible && !document.hidden
    function updateCounter() {
      if (counted.current >= 1 || !run() || !countVisible) {
        counterTween?.pause()
        return
      }
      if (!counterTween) {
        const state = { p: counted.current }
        counterTween = gsap.to(state, {
          p: 1,
          duration: 1.35 * (1 - state.p),
          ease: 'power2.out',
          onUpdate: () => {
            counted.current = state.p
            drawTotals(state.p)
          },
        })
      } else counterTween.resume()
    }
    function sync() {
      const active = run()
      el.dataset.running = String(active)
      if (active) {
        const b = el.getBoundingClientRect()
        if (dawn)
          sunrise(
            clamp((window.scrollY - dawn.start) / (dawn.end - dawn.start)),
          )
        if (quote) drawQuote(quote.progress)
        if (b.bottom > 0)
          reveal.forEach((n) => {
            const r = n.getBoundingClientRect()
            if (r.top < innerHeight * 0.95 && r.bottom > 0)
              n.classList.add('teacher-arrived')
          })
      } else {
        rotateX?.tween.pause()
        rotateY?.tween.pause()
      }
      updateCounter()
    }
    const watch = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      sync()
    })
    watch.observe(el)
    const counts = new IntersectionObserver(
      ([e]) => {
        countVisible = e.isIntersecting
        updateCounter()
      },
      { threshold: 0.25 },
    )
    counts.observe(one('.teacher-totals'))
    document.addEventListener('visibilitychange', sync)
    const ctx = gsap.context(() => {
      const playhead = { p: 0 },
        ink = { p: 0 }
      dawn = gsap.to(playhead, {
        p: 1,
        ease: 'none',
        onUpdate: () => {
          if (run()) sunrise(playhead.p)
        },
        scrollTrigger: {
          trigger: el,
          start: 'top 98%',
          end: () => '+=' + Math.min(el.offsetHeight * 0.45, innerHeight * 1.4),
          scrub: true,
        },
      }).scrollTrigger
      quote = gsap.to(ink, {
        p: 1,
        ease: 'none',
        onUpdate: () => {
          if (run()) drawQuote(ink.p)
        },
        scrollTrigger: {
          trigger: one('.teacher-quotation'),
          start: 'top 95%',
          end: 'center 50%',
          scrub: true,
        },
      }).scrollTrigger
      if (wide) {
        rotateX = gsap.quickTo(one('.teacher-tilt'), 'rotationX', {
          duration: 0.42,
          ease: 'power3.out',
        })
        rotateY = gsap.quickTo(one('.teacher-tilt'), 'rotationY', {
          duration: 0.42,
          ease: 'power3.out',
        })
      }
    }, el)
    drawTotals(counted.current)
    function move(e) {
      if (!run() || !wide || e.pointerType === 'touch') return
      const r = stage.getBoundingClientRect()
      rotateX((0.5 - clamp((e.clientY - r.top) / r.height)) * 12)
      rotateY((clamp((e.clientX - r.left) / r.width) - 0.5) * 12)
    }
    function reset() {
      if (wide && run()) {
        rotateX(0)
        rotateY(0)
      }
    }
    stage.addEventListener('pointermove', move)
    stage.addEventListener('pointerleave', reset)
    sync()
    return () => {
      geometry.disconnect()
      watch.disconnect()
      revealObserver.disconnect()
      counts.disconnect()
      document.removeEventListener('visibilitychange', sync)
      stage.removeEventListener('pointermove', move)
      stage.removeEventListener('pointerleave', reset)
      counterTween?.kill()
      ctx.revert()
      ;[
        ...sky,
        ...layers.filter(Boolean),
        ...words,
        underline,
        highContrast,
      ].forEach((n) => n.removeAttribute('style'))
      delete el.dataset.light
      delete el.dataset.running
    }
  }, [section, wide, reduced, lang])
}

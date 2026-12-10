// Keep deep links and the reader's place through hydration and bilingual reflow.
import { useLayoutEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
export default function useSectionAnchor() {
  useLayoutEffect(() => {
    let frame = 0,
      anchor = null,
      offset = 0,
      deadline = 0
    function stop() {
      cancelAnimationFrame(frame)
      anchor = null
    }
    function correct() {
      if (anchor?.isConnected) {
        const delta = anchor.getBoundingClientRect().top - offset
        if (Math.abs(delta) > 1)
          window.scrollTo({ top: scrollY + delta, behavior: 'instant' })
      }
    }
    function settle() {
      if (!anchor || performance.now() > deadline) return stop()
      correct()
      frame = requestAnimationFrame(settle)
    }
    function retain(node, y) {
      stop()
      anchor = node
      offset = y
      deadline = performance.now() + 1800
      settle()
    }
    function input(e) {
      if (!e.target.closest?.('.language button')) {
        if (!anchor?.matches('#faq') || !anchor.contains(e.target)) stop()
        return
      }
      stop()
      const middle = document.elementFromPoint(
        innerWidth * 0.5,
        innerHeight * 0.5,
      )
      const section = middle?.closest('#faq,.final-footer,.final-journey')
      if (section) retain(section, section.getBoundingClientRect().top)
    }
    function key(e) {
      if (e.key === 'Enter' || e.key === ' ') input(e)
      else stop()
    }
    function link() {
      const id = location.hash.slice(1)
      if (id !== 'faq' && id !== 'contact') return
      const node = document.getElementById(id)
      if (node)
        retain(node, (document.querySelector('header')?.offsetHeight || 72) + 2)
    }
    link()
    window.addEventListener('hashchange', link)
    window.addEventListener('wheel', stop, { passive: true })
    window.addEventListener('touchmove', stop, { passive: true })
    document.addEventListener('pointerdown', input, true)
    document.addEventListener('keydown', key, true)
    ScrollTrigger.addEventListener('refresh', correct)
    return () => {
      stop()
      window.removeEventListener('hashchange', link)
      window.removeEventListener('wheel', stop)
      window.removeEventListener('touchmove', stop)
      document.removeEventListener('pointerdown', input, true)
      document.removeEventListener('keydown', key, true)
      ScrollTrigger.removeEventListener('refresh', correct)
    }
  }, [])
}

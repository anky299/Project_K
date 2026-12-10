import React, { useEffect, useRef } from 'react'
import { createNoise2D } from 'simplex-noise'

export default function Atmosphere() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current,
      hero = canvas.closest('.hero'),
      holder = hero.querySelector('.incense'),
      ctx = canvas.getContext('2d')
    if (!ctx) return
    const noise = createNoise2D()
    let w = 0,
      h = 0,
      tipX = 0,
      tipY = 0,
      raf = 0,
      clock = 0,
      last = 0,
      inView = false
    const pointer = { x: -1000, y: -1000 }
    function resize() {
      const frame = canvas.getBoundingClientRect(),
        inc = holder.getBoundingClientRect()
      w = frame.width
      h = frame.height
      tipX = inc.left - frame.left + (inc.width * 53) / 160
      tipY = inc.top - frame.top + (inc.height * 18) / 138
      const dpr = Math.min(devicePixelRatio, 1.5)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    function draw(ts) {
      clock += last ? Math.min((ts - last) / 1000, 0.05) : 0
      last = ts
      ctx.clearRect(0, 0, w, h)
      const reach = Math.min(w * 0.7, 141)
      for (let i = 0; i < 26; i++) {
        const u = (i / 26 + clock * 0.064) % 1
        let x =
            tipX -
            u * reach * 0.32 +
            noise(u * 4, clock * 0.17) * reach * 0.11 * u,
          y = tipY - u * reach
        const dx = x - pointer.x,
          dy = y - pointer.y,
          dist = Math.hypot(dx, dy)
        if (dist < 32) x += Math.sign(dx) * (32 - dist) * 0.1
        const r = 1.7 + u * Math.min(13, w * 0.09),
          cloud = ctx.createRadialGradient(x, y, 0, x, y, r)
        cloud.addColorStop(0, 'rgba(101,77,61,' + 0.12 * (1 - u) ** 2 + ')')
        cloud.addColorStop(1, 'rgba(101,77,61,0)')
        ctx.fillStyle = cloud
        ctx.fillRect(x - r, y - r, r * 2, r * 2)
      }
      // Each cycle starts at a blossom and ends inside the same clipped garden.
      for (const [i, origin] of petalSources.entries()) {
        const u = (clock / (11 + i * 2) + i * 0.27) % 1
        ctx.save()
        ctx.translate(
          origin.x + Math.sin(u * 5 + i) * Math.min(19, w * 0.12) * u,
          origin.y + u * Math.min(170, h * 0.3),
        )
        ctx.rotate(i + u * 4)
        ctx.globalAlpha = 0.7 * Math.min(1, u * 18, (1 - u) * 6)
        ctx.fillStyle = i % 2 ? '#fff7da' : '#ce751f'
        ctx.beginPath()
        ctx.moveTo(-2, -3)
        ctx.quadraticCurveTo(4, -2, 3, 3)
        ctx.quadraticCurveTo(0, 6, -2, -3)
        ctx.fill()
        ctx.restore()
      }
      raf = requestAnimationFrame(draw)
    }
    let petalSources = []
    function measure() {
      resize()
      const frame = canvas.getBoundingClientRect()
      const flowers = hero.querySelectorAll(
        '.vine-drawing use[href="#vine-marigold"],.vine-drawing use[href="#vine-jasmine"]',
      )
      const visible = [...flowers]
        .map((f) => f.getBoundingClientRect())
        .map((b) => ({
          x: b.left + b.width * 0.48 - frame.left,
          y: b.bottom - frame.top,
        }))
        .filter((p) => p.x > 2 && p.x < w - 2)
      petalSources = visible.length
        ? [0, 0.4, 0.7, 0.9].map((n) => visible[Math.floor(n * visible.length)])
        : []
    }
    function sync() {
      cancelAnimationFrame(raf)
      last = 0
      if (inView && !document.hidden) raf = requestAnimationFrame(draw)
    }
    function move(e) {
      const b = canvas.getBoundingClientRect()
      pointer.x = e.clientX - b.left
      pointer.y = e.clientY - b.top
    }
    function leave() {
      pointer.x = -1000
      pointer.y = -1000
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting
      sync()
    })
    io.observe(hero)
    document.addEventListener('visibilitychange', sync)
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', leave)
    }
  }, [])
  return <canvas className="garden-atmosphere" aria-hidden="true" ref={ref} />
}

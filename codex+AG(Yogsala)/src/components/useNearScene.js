import { useEffect, useState } from 'react'
export default function useNearScene(ref) {
  const [near, setNear] = useState(false),
    [active, setActive] = useState(false)
  useEffect(() => {
    const node = ref.current
    let inView = false
    const sync = () => setActive(inView && !document.hidden)
    const pre = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true)
          pre.disconnect()
        }
      },
      { rootMargin: '1200px' },
    )
    const watch = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting
      if (inView) setNear(true)
      sync()
    })
    pre.observe(node)
    watch.observe(node)
    document.addEventListener('visibilitychange', sync)
    return () => {
      pre.disconnect()
      watch.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [ref])
  return { near, active }
}

import { useEffect, useState } from 'react'

/** True while `ref` is on screen. Used to pause heavy animation (canvas) when off-screen. */
export function useInView(ref, options = { threshold: 0.05 }) {
  const [inView, setInView] = useState(true)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), options)
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref])
  return inView
}

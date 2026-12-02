import { useEffect, useState } from 'react'


export function useInView(ref, options = { threshold: 0.05 }) {
  const [inView, setInView] = useState(true)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), options)
    io.observe(el)
    return () => io.disconnect()
  
  }, [ref])
  return inView
}

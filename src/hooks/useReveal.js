import { useEffect, useRef } from 'react'

// One shared IntersectionObserver for every <Reveal/> on the page (cheaper than one per element).
let observer
const getObserver = () => {
  if (observer || typeof IntersectionObserver === 'undefined') return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('in')
          observer.unobserve(e.target)
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )
  return observer
}

export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = getObserver()
    if (!io) return el.classList.add('in') // very old browsers: just show
    io.observe(el)
    return () => io.unobserve(el)
  }, [])
  return ref
}

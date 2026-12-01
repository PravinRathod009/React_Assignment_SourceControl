import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Scroll to #hash targets (with a short retry for lazy pages) or to top on route change. */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) { window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' }); return }
    let tries = 0
    const go = () => {
      const el = document.getElementById(hash.slice(1))
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      else if (tries++ < 20) setTimeout(go, 50)
    }
    go()
  }, [pathname, hash])
  return null
}

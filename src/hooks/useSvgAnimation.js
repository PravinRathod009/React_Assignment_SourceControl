import { useEffect } from 'react'
import { useInView } from './useInView'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/**
 * Runs an SVG's built-in animations (the moving dots) only while the SVG is on screen
 * and the visitor has not asked for reduced motion. Returns true while they should run.
 * Usage: const ref = useRef(null); const run = useSvgAnimation(ref); <svg ref={ref} className={run ? '' : 'is-paused'}>
 */
export function useSvgAnimation(ref) {
  const inView = useInView(ref)
  const reduced = usePrefersReducedMotion()
  const run = inView && !reduced
  useEffect(() => {
    const svg = ref.current
    if (!svg || !svg.pauseAnimations) return
    if (run) svg.unpauseAnimations()
    else svg.pauseAnimations()
  }, [run, ref])
  return run
}

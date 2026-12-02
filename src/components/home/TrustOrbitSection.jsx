import Reveal from '../ui/Reveal'
import TrustOrbit from '../graphics/TrustOrbit'
import { COMPACT, ORBIT_COPY, WIDE } from '../../data/trustOrbit'

/**
 * "AI Should Earn Your Trust." — sits directly above the existing Trust section (nothing there was changed).
 * Heading + text fade up with <Reveal/>; the diagram (components/graphics/TrustOrbit.jsx) animates itself
 * the moment this block scrolls into view (the `.reveal.in` class that <Reveal/> adds is the trigger).
 * Two copies of the diagram are rendered: a wide one (md and up) and a compact one for phones.
 */
export default function TrustOrbitSection() {
  return (
    <section id="ai-trust" aria-labelledby="ai-trust-title" className="relative scroll-mt-28 overflow-hidden bg-gradient-to-b from-[#fff0e2] via-[#fff7f0] to-white pt-12 md:pt-16">
      <div className="container">
        <Reveal className="mx-auto max-w-4xl text-center">
          <h2 id="ai-trust-title" className="text-[34px] font-extrabold leading-[1.12] tracking-tight text-ink sm:text-5xl md:text-6xl">
            {ORBIT_COPY.title}{' '}
            <span className="relative inline-block italic text-[#ff7a1a]">
              {ORBIT_COPY.accent}
              {/* hand-drawn underline that draws itself */}
              <svg viewBox="0 0 240 14" preserveAspectRatio="none" className="to-svg absolute -bottom-2 left-0 h-3 w-full md:-bottom-3 md:h-4" aria-hidden="true">
                <path d="M3 9 C 60 1, 130 1, 237 6" fill="none" stroke="#ff7a1a" strokeWidth="4" strokeLinecap="round" pathLength="1" className="to-draw" style={{ '--dl': '.9s' }} />
              </svg>
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-muted md:text-lg">{ORBIT_COPY.body}</p>
        </Reveal>

        <Reveal delay={150} className="mx-auto mt-6 max-w-6xl pb-12 md:mt-4 md:pb-16">
          <TrustOrbit layout={WIDE} className="hidden w-full md:block" />
          <TrustOrbit layout={COMPACT} className="mx-auto block w-full max-w-[420px] md:hidden" />
        </Reveal>
      </div>
    </section>
  )
}

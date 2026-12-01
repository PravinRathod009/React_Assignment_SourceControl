import { useMemo } from 'react'
import { glyphTexture } from './glyphTexture'

/**
 * "SourceControl" in gold with code symbols visible inside the letters.
 * The trick is CSS `background-clip: text` (see .hero-wordmark in styles/index.css):
 *   1. the heading gets a background = symbol picture on top of a gold gradient
 *   2. `background-clip: text` cuts that background to the shape of the letters
 *   3. `color: transparent` lets the background show through
 * On phones the two words stack ("Source" / "Control"); from md up they sit on one line.
 */
export default function HeroTitle({ paused = false }) {
  const glyphs = useMemo(glyphTexture, [])
  return (
    <div className="relative">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[140%] w-[110%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(224,178,74,.16),transparent_62%)]" aria-hidden="true" />
      <h1
        aria-label="SourceControl"
        className={`hero-wordmark relative text-[clamp(56px,17vw,104px)] md:text-[clamp(88px,10.5vw,156px)] ${paused ? 'is-paused' : ''}`}
        style={{ '--glyphs': glyphs }}
      >
        <span className="block md:inline">Source</span>
        <span className="block md:inline">Control</span>
      </h1>
    </div>
  )
}

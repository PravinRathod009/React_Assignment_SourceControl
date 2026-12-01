import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { HOW } from '../../data/home'

// Each step gets a progressively deeper gold; md+ uses chevron clip-paths.
const TONES = ['#fbf3e1', '#f7e8c4', '#f2dba4', '#ecce85']

export default function HowSection() {
  return (
    <section id="how" className="scroll-mt-24 pb-16 md:pb-24">
      <div className="container">
        <Reveal><SectionHeading eyebrow={HOW.eyebrow} title={HOW.title} /></Reveal>
        <div className="mx-auto mt-10 grid max-w-5xl gap-3 sm:grid-cols-2 md:flex md:gap-0">
          {HOW.steps.map((s, i) => (
            <Reveal
              key={s.n} delay={i * 110}
              className="group relative flex-1 rounded-xl p-5 text-ink transition duration-300 hover:-translate-y-1 md:rounded-none md:px-7 md:py-7 md:[clip-path:polygon(0_0,calc(100%-22px)_0,100%_50%,calc(100%-22px)_100%,0_100%,22px_50%)] md:first:[clip-path:polygon(0_0,calc(100%-22px)_0,100%_50%,calc(100%-22px)_100%,0_100%)] md:[&:not(:first-child)]:-ml-3 md:last:[clip-path:polygon(0_0,100%_0,100%_100%,0_100%,22px_50%)]"
              style={{ '--d': `${i * 110}ms`, background: TONES[i] }}
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-white/70 text-[10px] font-bold text-gold md:ml-3">{s.n}</span>
              <h3 className="mt-3 text-lg font-semibold md:ml-3">{s.t}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink/70 md:ml-3 md:pr-4">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

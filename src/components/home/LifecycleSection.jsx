import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { LIFECYCLE } from '../../data/home'

export default function LifecycleSection() {
  return (
    <section id="lifecycle" className="section scroll-mt-24">
      <div className="container grid max-w-5xl gap-10 md:grid-cols-2 md:gap-16">
        <Reveal className="md:sticky md:top-32 md:self-start">
          <h2 className="text-center text-3xl font-semibold leading-[1.15] md:text-left md:text-4xl lg:text-5xl">
            {LIFECYCLE.title}<br /><span className="text-gold">{LIFECYCLE.accent}</span>
          </h2>
        </Reveal>
        <ol className="relative mx-auto w-full max-w-xl space-y-5 md:mx-0">
          <span className="absolute bottom-4 left-[17px] top-4 w-px bg-gradient-to-b from-goldsoft via-goldsoft/50 to-transparent" aria-hidden="true" />
          {LIFECYCLE.steps.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 70} className="group relative flex gap-4">
              <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-goldsoft/70 bg-page text-gold transition duration-300 group-hover:scale-110 group-hover:bg-goldsoft group-hover:text-night"><Icon name={s.icon} size={15} /></span>
              <div className="pt-0.5">
                <h3 className="text-[15px] font-semibold">{s.t}</h3>
                <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

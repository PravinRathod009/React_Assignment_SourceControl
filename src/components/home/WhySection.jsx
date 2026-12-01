import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { ILLUSTRATIONS } from '../graphics/Illustrations'
import { WHY } from '../../data/home'

export default function WhySection() {
  return (
    <section id="why" className="section scroll-mt-24">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow={WHY.eyebrow} title={WHY.title}>
            <p className="mt-2 text-xl font-medium leading-snug text-ink md:text-2xl">{WHY.lead1}<br />{WHY.lead2}</p>
            <p className="max-w-2xl text-sm leading-relaxed text-muted md:text-[15px]">{WHY.body}</p>
            <p className="text-sm font-semibold text-gold">{WHY.kicker}</p>
          </SectionHeading>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
          {WHY.cards.map((c, i) => {
            const Art = ILLUSTRATIONS[c.id]
            return (
              <Reveal key={c.id} delay={i * 90} className="group card p-3 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="h-32 overflow-hidden rounded-xl bg-sand2/60 p-1 transition duration-500 group-hover:scale-[1.02]"><Art /></div>
                <h3 className="mt-3 px-1 text-sm font-semibold">{c.title}</h3>
                <p className="mb-1 mt-1 px-1 text-[13px] leading-relaxed text-muted">{c.text}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

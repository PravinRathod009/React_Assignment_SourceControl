import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { CanvasMock, GatewayMock } from '../graphics/Mockups'
import { ENTRY } from '../../data/home'

export default function EntrySection() {
  return (
    <section id="entry" className="section scroll-mt-24">
      <div className="container">
        <Reveal><SectionHeading eyebrow={ENTRY.eyebrow} title={ENTRY.title} /></Reveal>
        <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
          {ENTRY.items.map((it, i) => (
            <Reveal key={it.name} delay={i * 120} className="group card p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
              <p className="eyebrow">{it.label}</p>
              <h3 className="mb-4 mt-1 text-lg font-semibold">{it.name}</h3>
              <div className="transition duration-500 group-hover:scale-[1.015]">{it.kind === 'canvas' ? <CanvasMock /> : <GatewayMock />}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

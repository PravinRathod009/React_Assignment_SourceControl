import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import Graph from '../graphics/Graph'
import { BIG_MAP, BIG_MAP_M } from '../graphics/maps'
import { CONNECTED } from '../../data/home'

const STATS = [['Evidence score', 'Strong'], ['Live', '●'], ['Active policies', '3'], ['Traced requests', '20']]

export default function ConnectedSection() {
  return (
    <section id="connected" className="section scroll-mt-24 bg-sand">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow={CONNECTED.eyebrow} title={CONNECTED.title}>
            <p className="max-w-xl text-sm text-muted md:text-[15px]">{CONNECTED.body}</p>
          </SectionHeading>
        </Reveal>
        <Reveal delay={100} className="card mx-auto mt-10 max-w-2xl p-4 pb-5 md:p-8">
          <p className="mb-2 text-center text-[11px] font-semibold">SourceControl Governance Relationship Map</p>
          <Graph {...BIG_MAP} title="Connected view of AI trust from request to outcome" className="hidden md:block" />
          <Graph {...BIG_MAP_M} title="Connected view of AI trust from request to outcome" className="md:hidden" />
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {STATS.map(([k, v]) => (
              <div key={k} className="rounded-lg border border-line bg-surface px-3 py-1.5">
                <p className="text-[8px] font-bold uppercase tracking-wider text-muted">{k}</p>
                <p className={`text-xs font-semibold ${v === '●' ? 'animate-dots text-orange-400' : ''}`}>{v}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

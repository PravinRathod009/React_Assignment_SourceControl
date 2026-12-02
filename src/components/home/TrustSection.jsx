import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal'
import Graph from '../graphics/Graph'
import { SMALL_MAP, SMALL_MAP_M } from '../graphics/maps'
// import { TRUST } from '../../data/home'

export default function TrustSection() {
  return (
    <section id="trust" className="relative scroll-mt-28 bg-gradient-to-b from-sand to-page pb-16 pt-14 md:pb-24 md:pt-20">
      <div className="container">
        <Reveal className="mx-auto max-w-3xl text-center">
          {/* <h2 className="text-4xl font-semibold leading-[1.1] md:text-6xl">{TRUST.title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted md:text-base">{TRUST.body}</p> */}
          <div className="mt-0 flex flex-wrap items-center justify-center gap-3">
            <Link to="/contact" className="btn btn-primary">Start with Canvas <ArrowRight size={15} /></Link>
            <Link to="/contact" className="btn btn-ghost">Explore SourceControl for Business</Link>
          </div>
        </Reveal>

        <Reveal delay={120} className="card mx-auto mt-12 max-w-5xl p-4 md:p-6">
          <div className="mb-2 flex items-center justify-between gap-3">
            <p className="text-[12px] font-semibold text-ink">SourceControl Governance Relationship Map</p>
            <div className="hidden gap-1.5 sm:flex">
              {['Systems', 'Policies', 'Decisions'].map((t) => <span key={t} className="rounded-full border border-line bg-sand px-2.5 py-0.5 text-[10px] text-muted">{t}</span>)}
            </div>
          </div>
          <Graph {...SMALL_MAP} title="Governance relationship map: users, prompts and policies flowing through the AI Gateway" className="hidden max-h-[420px] md:block" />
          <Graph {...SMALL_MAP_M} title="Governance relationship map: users, prompts and policies flowing through the AI Gateway" className="md:hidden" />
        </Reveal>
      </div>
    </section>
  )
}

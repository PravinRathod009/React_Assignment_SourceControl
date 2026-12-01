import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import { EXPLORE } from '../../data/contact'

export default function ExploreSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sand to-page py-16 md:py-24">
      <div className="absolute -right-24 top-0 h-72 w-72 rounded-full bg-goldsoft/15 blur-3xl" aria-hidden="true" />
      <div className="container relative">
        <Reveal>
          <p className="eyebrow">Explore SourceControl</p>
          <h2 className="mt-3 text-3xl font-extrabold md:text-5xl">A complete AI control plane.</h2>
          <p className="mt-3 text-muted">Different entry points. A shared foundation. Complete control.</p>
          <p className="mt-3 max-w-2xl text-sm text-muted">Evaluate, govern and control your AI with a connected suite of products built for people, systems and the enterprise.</p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {EXPLORE.map((e, i) => (
            <Reveal key={e.t} delay={i * 120}>
              <Link to="/" className="group card block h-full p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-sand text-ink"><Icon name={e.icon} size={18} /></span>
                  <div>
                    <p className="eyebrow !text-[10px]">{e.tag}</p>
                    <h3 className="mt-0.5 text-lg font-semibold">{e.t}</h3>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{e.d}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold">{e.cta}<ArrowRight size={14} className="text-gold transition group-hover:translate-x-1" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { CTA } from '../../data/home'

const STEPS = ['eye', 'shield', 'file', 'refresh']

export default function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-night py-20 text-white md:py-28">
      <div className="hero-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="absolute left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 rounded-full bg-goldsoft/10 blur-3xl" aria-hidden="true" />
      <Reveal className="container relative text-center">
        <div className="mx-auto mb-8 flex max-w-xs items-center justify-center" aria-hidden="true">
          {STEPS.map((s, i) => (
            <span key={s} className="flex items-center">
              <span className={`grid h-9 w-9 place-items-center rounded-lg border ${i === 0 ? 'animate-floaty border-goldsoft bg-goldsoft/15 text-goldsoft shadow-[0_0_24px_rgba(224,178,74,.35)]' : 'border-white/15 text-white/40'}`}><Icon name={s} size={15} /></span>
              {i < 3 && <i className="h-px w-8 bg-white/15" />}
            </span>
          ))}
        </div>
        <h2 className="text-4xl font-semibold md:text-6xl">
          {CTA.title.join(' ')} <span className="text-goldsoft">{CTA.accent}</span>
        </h2>
        <div className="mx-auto mt-5 h-px w-12 bg-goldsoft/60" />
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/contact" className="btn btn-gold">Start with Canvas <ArrowRight size={15} /></Link>
          <Link to="/contact" className="btn border border-white/20 bg-white/5 text-white hover:-translate-y-0.5 hover:border-goldsoft">Talk to Sales</Link>
        </div>
        <p className="mt-8 text-xs text-white/40">{CTA.foot}</p>
      </Reveal>
    </section>
  )
}

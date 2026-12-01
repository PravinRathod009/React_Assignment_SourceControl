import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { PRICING } from '../../data/home'

export default function PricingSection() {
  return (
    <section id="pricing" className="section scroll-mt-24 bg-sand">
      <div className="container max-w-5xl">
        <Reveal>
          <p className="eyebrow inline-flex items-center gap-3"><i className="h-px w-5 bg-goldsoft/70" />{PRICING.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight md:text-5xl">{PRICING.title[0]}<br />{PRICING.title[1]}</h2>
          <p className="mt-3 text-sm text-muted">{PRICING.body}</p>
        </Reveal>
        <div className="card mt-8 grid grid-cols-2 gap-3 p-3 md:grid-cols-4 md:p-4">
          {PRICING.items.map((p, i) => (
            <Reveal key={p.t} delay={(i % 4) * 70} className={`group rounded-xl border p-4 text-center transition duration-300 hover:-translate-y-1 hover:shadow-card ${p.included ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/40' : 'border-line bg-surface'}`}>
              <span className={`mx-auto grid h-8 w-8 place-items-center rounded-lg ${p.included ? 'bg-emerald-100 text-emerald-600' : 'bg-goldsoft/20 text-gold'} transition group-hover:scale-110`}><Icon name={p.icon} size={15} /></span>
              <h3 className="mt-2.5 text-[13px] font-semibold">{p.t}</h3>
              <p className={`mt-0.5 text-[11px] ${p.included ? 'font-semibold text-emerald-600' : 'text-muted'}`}>{p.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

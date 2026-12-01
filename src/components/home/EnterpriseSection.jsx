import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { ENTERPRISE } from '../../data/home'

export default function EnterpriseSection() {
  return (
    <section id="enterprise" className="scroll-mt-24 pb-16 md:pb-24">
      <div className="container max-w-5xl">
        <Reveal>
          <p className="eyebrow inline-flex items-center gap-3"><i className="h-px w-5 bg-goldsoft/70" />{ENTERPRISE.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{ENTERPRISE.title}</h2>
          <p className="mt-3 max-w-md text-sm text-muted">{ENTERPRISE.body}</p>
        </Reveal>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ENTERPRISE.items.map(([icon, label], i) => (
            <Reveal key={label} delay={(i % 3) * 80} className="group card flex items-center gap-3 px-4 py-3.5 transition duration-300 hover:-translate-y-0.5 hover:border-goldsoft">
              <span className="text-gold transition group-hover:scale-110"><Icon name={icon} size={16} /></span>
              <span className="text-[13px] font-medium">{label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

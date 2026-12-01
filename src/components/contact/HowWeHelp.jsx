import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import { HOW_WE_HELP } from '../../data/contact'

export default function HowWeHelp({ compact = false }) {
  return (
    <div>
      <p className="eyebrow flex items-center gap-3 !text-muted">How we help<i className="h-px flex-1 bg-line" /></p>
      <div className={`mt-5 grid gap-3 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>
        {HOW_WE_HELP.map((h, i) => (
          <Reveal key={h.t} delay={i * 80} className="group card p-4 transition duration-300 hover:-translate-y-1 hover:border-goldsoft hover:shadow-lift">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-sand text-muted transition duration-300 group-hover:bg-navy group-hover:text-white dark:group-hover:text-night"><Icon name={h.icon} size={15} /></span>
            <h3 className="mt-3 text-sm font-semibold">{h.t}</h3>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{h.d}</p>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

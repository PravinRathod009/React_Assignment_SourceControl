import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import { NEXT_STEPS } from '../../data/contact'

export default function NextSteps() {
  return (
    <div>
      <p className="eyebrow flex items-center gap-3 !text-muted">What happens next<i className="h-px flex-1 bg-line" /></p>
      <ol className="relative mt-5 space-y-6">
        <span className="absolute bottom-3 left-[17px] top-3 w-px bg-gradient-to-b from-goldsoft to-transparent" aria-hidden="true" />
        {NEXT_STEPS.map((s, i) => (
          <Reveal as="li" key={s.t} delay={i * 110} className="relative flex gap-4">
            <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-surface text-muted shadow-card">
              <Icon name={s.icon} size={15} />
              <b className="absolute -right-1.5 -top-1.5 grid h-4 w-4 place-items-center rounded-full bg-goldsoft text-[9px] font-bold text-night">{i + 1}</b>
            </span>
            <div><h3 className="text-sm font-semibold">{s.t}</h3><p className="mt-0.5 text-[13px] leading-relaxed text-muted">{s.d}</p></div>
          </Reveal>
        ))}
      </ol>
    </div>
  )
}

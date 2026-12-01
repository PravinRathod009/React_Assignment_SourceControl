import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { PLATFORM } from '../../data/home'

const TONE = {
  slate: 'from-slate-200/80 to-slate-100/50 border-slate-300/60 text-slate-600',
  violet: 'from-violet-200/80 to-violet-100/50 border-violet-300/60 text-violet-600',
  teal: 'from-teal-200/80 to-teal-100/50 border-teal-300/60 text-teal-600',
  green: 'from-emerald-200/80 to-emerald-100/50 border-emerald-300/60 text-emerald-600',
}

export default function PlatformSection() {
  return (
    <section id="platform" className="section scroll-mt-24 bg-sand">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow={PLATFORM.eyebrow} title={PLATFORM.title}>
            <p className="max-w-xl text-sm text-muted md:text-[15px]">{PLATFORM.body}</p>
          </SectionHeading>
        </Reveal>
        <div className="mx-auto mt-10 max-w-4xl">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {PLATFORM.layers.map((l, i) => (
              <Reveal key={l.name} delay={i * 100} className={`group rounded-xl border bg-gradient-to-b p-3 transition duration-300 hover:-translate-y-1 hover:shadow-lift ${TONE[l.tone]}`}>
                <p className="text-xs font-semibold text-ink/80">{l.name}</p>
                <div className="mt-3 flex items-center justify-between rounded-lg bg-white/60 px-3 py-4">
                  <div className="flex flex-col gap-2">{[0, 1, 2].map((k) => <i key={k} className="h-1.5 w-1.5 rounded-full border border-current opacity-60" />)}</div>
                  <i className="mx-2 h-px flex-1 bg-current opacity-40 [mask-image:repeating-linear-gradient(90deg,#000_0_4px,transparent_4px_8px)]" />
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-white shadow-card transition duration-300 group-hover:scale-110"><Icon name={l.icon} size={15} /></span>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mx-auto hidden h-6 grid-cols-4 gap-3 md:grid" aria-hidden="true">
            {[0, 1, 2, 3].map((k) => <i key={k} className="mx-auto h-full w-px bg-goldsoft/70" />)}
          </div>
          <Reveal delay={300} className="mt-3 rounded-xl bg-navy py-3 text-center text-[13px] font-semibold text-white shadow-lift md:mt-0 dark:text-night">SourceControl</Reveal>
        </div>
      </div>
    </section>
  )
}

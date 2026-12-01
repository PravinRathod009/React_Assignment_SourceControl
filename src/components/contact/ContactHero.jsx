import { useEffect, useState } from 'react'
import { ArrowRight, CircleCheck } from 'lucide-react'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import { CONTACT_HERO } from '../../data/contact'
import { SITE } from '../../config/site'

function ChatVisual() {
  // 0: empty → 1: user message → 2: typing → 3: reply
  const [step, setStep] = useState(0)
  useEffect(() => {
    const t = [setTimeout(() => setStep(1), 700), setTimeout(() => setStep(2), 1700), setTimeout(() => setStep(3), 3200)]
    return () => t.forEach(clearTimeout)
  }, [])
  return (
    <div className="relative mx-auto h-[340px] w-full max-w-[420px] sm:h-[380px]" aria-hidden="true">
      <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-amber-100 to-amber-200/70 blur-[2px] sm:h-[340px] sm:w-[340px]" />
      <div className="absolute inset-0 animate-floaty">
        <span className="absolute left-2 top-4 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] font-medium shadow-card"><Icon name="chart" size={12} className="text-gold" />Evaluate AI</span>
        <span className="absolute right-2 top-0 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] font-medium shadow-card"><Icon name="shield" size={12} className="text-gold" />Govern AI</span>
        <div className="absolute inset-x-8 top-14 overflow-hidden rounded-2xl border border-line bg-surface shadow-lift sm:inset-x-10">
          <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-navy text-[10px] font-bold text-white dark:text-night">SC</span>
            <div>
              <p className="text-[11px] font-semibold leading-tight">SourceControl team</p>
              <p className="flex items-center gap-1 text-[9px] text-muted"><i className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Online · replies within a business day</p>
            </div>
          </div>
          <div className="flex min-h-[170px] flex-col gap-2.5 p-4">
            {step >= 1 && <p className="ml-auto max-w-[85%] animate-pop rounded-xl rounded-br-sm bg-navy px-3 py-2 text-[11px] leading-snug text-white dark:text-night">We’re running 40+ AI agents. How do we keep them under control?</p>}
            {step === 2 && <p className="animate-pop rounded-xl bg-sand px-3 py-2.5"><span className="flex gap-1">{[0, 1, 2].map((i) => <i key={i} className="h-1.5 w-1.5 animate-dots rounded-full bg-muted" style={{ animationDelay: `${i * 160}ms` }} />)}</span></p>}
            {step >= 3 && <p className="max-w-[88%] animate-pop rounded-xl border-l-2 border-goldsoft bg-sand px-3 py-2 text-[11px] leading-snug text-ink/80">Let’s map where you need more control — usage, access, policies and evidence.</p>}
          </div>
        </div>
        <span className="absolute bottom-6 right-0 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] font-medium shadow-card"><CircleCheck size={13} className="text-emerald-500" />Evidence ready</span>
      </div>
    </div>
  )
}

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sand via-page to-page pb-10 pt-12 md:pb-16 md:pt-20">
      <div className="container grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <p className="eyebrow">{CONTACT_HERO.eyebrow}</p>
          <h1 className="mt-4 text-[34px] font-extrabold uppercase leading-[1.05] tracking-tight text-navy sm:text-5xl lg:text-[56px] dark:text-ink">
            {CONTACT_HERO.title[0]}<br />
            <span className="bg-[linear-gradient(transparent_62%,rgb(224_178_74/.55)_62%)] bg-no-repeat">{CONTACT_HERO.title[1]}</span>
          </h1>
          <p className="mt-6 text-lg font-medium md:text-xl">{CONTACT_HERO.lead}</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted md:text-[15px]">{CONTACT_HERO.body}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#form" className="btn btn-primary">Send us a message <ArrowRight size={15} /></a>
            <a href={`mailto:${SITE.email}?subject=Talk%20to%20sales`} className="btn btn-ghost">Talk to sales</a>
          </div>
        </Reveal>
        <Reveal delay={150}><ChatVisual /></Reveal>
      </div>
    </section>
  )
}

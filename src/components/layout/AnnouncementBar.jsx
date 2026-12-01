import { TICKER } from '../../config/site'
import SmartLink from '../ui/NavLink'
import { ArrowRight } from 'lucide-react'

function Item({ badge, text, cta, to }) {
  return (
    <span className="mx-8 inline-flex shrink-0 items-center gap-2.5">
      <span className="rounded bg-goldsoft px-1.5 py-[3px] text-[9px] font-extrabold leading-none tracking-wider text-night">{badge}</span>
      <span className="text-white/85">{text}</span>
      <SmartLink to={to} className="inline-flex items-center gap-1 font-semibold text-goldsoft hover:underline">{cta}<ArrowRight size={11} /></SmartLink>
    </span>
  )
}

export default function AnnouncementBar() {
  // The list is rendered twice and translated by -50% for a seamless loop.
  return (
    <div className="group relative overflow-hidden bg-night text-[11px] leading-7" role="region" aria-label="Announcements">
      <div className="flex w-max animate-marquee whitespace-nowrap group-hover:[animation-play-state:paused]">
        {[0, 1].map((k) => (
          <div key={k} className="flex" aria-hidden={k === 1}>
            {TICKER.map((t, i) => <Item key={i} {...t} />)}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-night to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-night to-transparent" />
    </div>
  )
}

import { ArrowUp } from 'lucide-react'
import Logo from '../ui/Logo'
import SmartLink from '../ui/NavLink'
import { Facebook, Instagram, LinkedIn, XIcon } from '../ui/SocialIcons'
import { FOOTER_COLUMNS, SITE } from '../../config/site'

const SOCIALS = [
  { label: 'LinkedIn', Icon: LinkedIn }, { label: 'Instagram', Icon: Instagram },
  { label: 'Facebook', Icon: Facebook }, { label: 'X', Icon: XIcon },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-page">
      <div className="container relative z-10 grid gap-10 pb-6 pt-14 md:grid-cols-[1.4fr_1fr_1fr] md:gap-12">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-muted">AI should earn your trust. Compare, evaluate and govern AI with clarity and control.</p>
          <div className="mt-5 flex gap-2">
            {SOCIALS.map(({ label, Icon }) => (
              <a key={label} href="#" onClick={(e) => e.preventDefault()} aria-label={label} className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition hover:-translate-y-0.5 hover:border-goldsoft hover:text-ink"><Icon /></a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 md:col-span-2 md:grid-cols-2">
          <FooterCol col={FOOTER_COLUMNS[0]} />
          <div className="flex flex-col gap-8">
            <FooterCol col={FOOTER_COLUMNS[1]} />
            <FooterCol col={FOOTER_COLUMNS[2]} />
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="watermark relative -mb-6 select-none whitespace-nowrap text-center text-[clamp(48px,11vw,190px)] leading-[0.85]">SourceControl</div>

      <div className="container relative z-10 flex items-center justify-between border-t border-line py-5 text-[12px] text-muted">
        <span>© {SITE.year} SourceControl. All rights reserved.</span>
        <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="grid h-8 w-8 place-items-center rounded-full border border-line transition hover:-translate-y-0.5 hover:border-goldsoft hover:text-ink"><ArrowUp size={14} /></button>
      </div>
    </footer>
  )
}

function FooterCol({ col }) {
  return (
    <div>
      <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-ink">{col.title}<span className="mt-1.5 block h-0.5 w-5 rounded bg-goldsoft" /></h3>
      <ul className="space-y-2.5">
        {col.links.map((l) => (
          <li key={l.label}><SmartLink to={l.to} className="text-[13px] text-muted transition hover:text-ink hover:underline hover:decoration-goldsoft hover:underline-offset-4">{l.label}</SmartLink></li>
        ))}
      </ul>
    </div>
  )
}

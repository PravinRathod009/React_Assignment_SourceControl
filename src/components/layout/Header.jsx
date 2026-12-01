import { useEffect, useState } from 'react'
import { NavLink as RouterLink, useLocation } from 'react-router-dom'
import { ArrowRight, Menu, X } from 'lucide-react'
import Logo from '../ui/Logo'
import SmartLink from '../ui/NavLink'

import { NAV_LINKS } from '../../config/site'

export default function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => setOpen(false), [pathname, hash])
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8)
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className={`relative z-40 border-b transition-all duration-300 ${scrolled ? 'border-line bg-surface/90 shadow-card backdrop-blur-md' : 'border-transparent bg-surface'}`}>
      <div className="container flex h-[64px] items-center justify-between gap-6">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <SmartLink key={l.label} to={l.to} className="group relative rounded-full px-3.5 py-2 text-[13px] font-medium text-muted transition-colors hover:text-ink">
              {l.label}
              <span className="absolute inset-x-3.5 bottom-1 h-px origin-left scale-x-0 bg-goldsoft transition-transform duration-300 group-hover:scale-x-100" />
            </SmartLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
        
          <RouterLink to="/contact" className="btn btn-primary whitespace-nowrap !px-3.5 !py-2 text-[13px] sm:!px-4">
            Contact us <ArrowRight size={14} />
          </RouterLink>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile / tablet menu: animates open with a grid-rows transition (no layout JS) */}
      <div id="mobile-menu" className={`absolute inset-x-0 top-full grid overflow-hidden border-b border-line bg-surface shadow-lift transition-[grid-template-rows,opacity] duration-300 lg:hidden ${open ? 'grid-rows-[1fr] opacity-100' : 'pointer-events-none grid-rows-[0fr] opacity-0'}`}>
        <div className="min-h-0">
          <nav className="container flex flex-col py-3" aria-label="Mobile">
            {NAV_LINKS.map((l, i) => (
              <SmartLink key={l.label} to={l.to} style={{ transitionDelay: open ? `${i * 40}ms` : '0ms' }} className={`flex items-center justify-between border-b border-line/70 py-3.5 text-[15px] font-medium text-ink transition duration-300 ${open ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'}`}>
                {l.label}<ArrowRight size={14} className="text-gold" />
              </SmartLink>
            ))}
            <RouterLink to="/contact" className="btn btn-primary mt-4">Contact us <ArrowRight size={14} /></RouterLink>
          </nav>
        </div>
      </div>
    </header>
  )
}

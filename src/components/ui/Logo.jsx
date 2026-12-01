import { Link } from 'react-router-dom'

export function LogoMark({ size = 28, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <circle cx="12.5" cy="16" r="6.4" stroke="currentColor" strokeWidth="2.6" />
      <circle cx="19.5" cy="16" r="6.4" stroke="rgb(var(--goldsoft))" strokeWidth="2.6" />
    </svg>
  )
}

export default function Logo({ className = '', stacked = false, ...rest }) {
  return (
    <Link to="/" aria-label="SourceControl home" className={`group inline-flex items-center gap-2 text-ink ${stacked ? 'flex-col gap-0.5' : ''} ${className}`} {...rest}>
      <LogoMark size={stacked ? 26 : 28} className="transition-transform duration-500 group-hover:rotate-[20deg]" />
      <span className={`font-semibold tracking-tight ${stacked ? 'text-[11px]' : 'text-[15px] sm:text-[17px]'}`}>SourceControl</span>
    </Link>
  )
}

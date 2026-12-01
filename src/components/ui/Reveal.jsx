import { useReveal } from '../../hooks/useReveal'

/** Fades/slides children in once when scrolled into view. `delay` is in ms (for staggering). */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useReveal()
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

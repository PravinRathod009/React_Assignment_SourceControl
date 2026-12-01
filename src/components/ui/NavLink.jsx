import { Link } from 'react-router-dom'

/**
 * Handles both page links ("/contact") and section links ("/#pricing").
 * Section links go to the Home route with a hash; <ScrollManager/> does the smooth scroll.
 */
export default function SmartLink({ to, children, ...rest }) {
  if (to === '#') return <a href="#" onClick={(e) => e.preventDefault()} {...rest}>{children}</a>
  if (to.startsWith('/#')) return <Link to={{ pathname: '/', hash: to.slice(1) }} {...rest}>{children}</Link>
  return <Link to={to} {...rest}>{children}</Link>
}

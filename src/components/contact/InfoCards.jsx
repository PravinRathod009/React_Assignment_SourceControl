import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import { SITE } from '../../config/site'

const Row = ({ icon, title, text, href, delay }) => {
  const Tag = href ? 'a' : 'div'
  return (
    <Reveal delay={delay}>
      <Tag href={href} className="group card flex items-center gap-4 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-goldsoft">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy text-white transition duration-300 group-hover:scale-105 dark:text-night"><Icon name={icon} size={16} /></span>
        <span className="min-w-0">
          <span className="block text-[13px] font-semibold">{title}{href && <span className="ml-1 text-gold transition group-hover:translate-x-0.5">→</span>}</span>
          <span className="block truncate text-[12.5px] text-muted">{text}</span>
        </span>
      </Tag>
    </Reveal>
  )
}

export default function InfoCards() {
  return (
    <section className="pb-12 md:pb-16">
      <div className="container grid gap-3 md:grid-cols-3">
        <Row delay={0} icon="mail" title="Email us" text={SITE.email} href={`mailto:${SITE.email}`} />
        <Row delay={80} icon="chat" title="Speak with our team" text="Book a meeting and discuss your requirements." href={`mailto:${SITE.email}?subject=Book%20a%20meeting`} />
        <Row delay={160} icon="clock" title="Our response time" text="We typically respond within one business day." />
      </div>
    </section>
  )
}

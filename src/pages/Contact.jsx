import { useEffect } from 'react'
import ContactHero from '../components/contact/ContactHero'
import InfoCards from '../components/contact/InfoCards'
import ContactForm from '../components/contact/ContactForm'
import NextSteps from '../components/contact/NextSteps'
import HowWeHelp from '../components/contact/HowWeHelp'
import ExploreSection from '../components/contact/ExploreSection'

export default function Contact() {
  useEffect(() => { document.title = 'Contact — SourceControl' }, [])
  return (
    <>
      <ContactHero />
      <InfoCards />
      <section className="pb-14 md:pb-20">
        <div className="container grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <ContactForm />
          <aside className="space-y-10 lg:sticky lg:top-32 lg:self-start">
            <NextSteps />
            <HowWeHelp compact />
          </aside>
        </div>
      </section>
      <ExploreSection />
    </>
  )
}

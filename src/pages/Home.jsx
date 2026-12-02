import { useEffect } from 'react'
import HeroStage from '../components/home/hero/HeroStage'
import TrustOrbitSection from '../components/home/TrustOrbitSection'
import TrustSection from '../components/home/TrustSection'
import WhySection from '../components/home/WhySection'
import HowSection from '../components/home/HowSection'
import ConnectedSection from '../components/home/ConnectedSection'
import EntrySection from '../components/home/EntrySection'
import PlatformSection from '../components/home/PlatformSection'
import LifecycleSection from '../components/home/LifecycleSection'
import EnterpriseSection from '../components/home/EnterpriseSection'
import PricingSection from '../components/home/PricingSection'
import CtaSection from '../components/home/CtaSection'

export default function Home() {
  useEffect(() => { document.title = 'SourceControl — AI should earn your trust' }, [])
  return (
    <>
      <HeroStage />
      <TrustOrbitSection />
      <TrustSection />
      <WhySection />
      <HowSection />
      <ConnectedSection />
      <EntrySection />
      <PlatformSection />
      <LifecycleSection />
      <EnterpriseSection />
      <PricingSection />
      <CtaSection />
    </>
  )
}

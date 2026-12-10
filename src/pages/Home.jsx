import Seo from '../components/ui/Seo'
import Hero from '../components/hero/Hero'
import Services from '../components/sections/Services'
import Audiences from '../components/sections/Audiences'
import Work from '../components/sections/Work'
import Facts from '../components/sections/Facts'
import Process from '../components/sections/Process'
import WhyUs from '../components/sections/WhyUs'
import Testimonials from '../components/sections/Testimonials'
import TechStack from '../components/sections/TechStack'
import Faq from '../components/sections/Faq'

export default function Home() {
  return (
    <>
      <Seo />
      <Hero />
      <Services />
      <Audiences />
      <Work />
      <Facts />
      <Process />
      <WhyUs />
      <Testimonials />
      <TechStack />
      <Faq />
    </>
  )
}

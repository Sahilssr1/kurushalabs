import Seo from '../components/ui/Seo'
import Hero from '../components/hero/Hero'
import Intro from '../components/sections/Intro'
import Showreel from '../components/sections/Showreel'
import Products from '../components/sections/Products'
import Services from '../components/sections/Services'
import Approach from '../components/sections/Approach'
import WhyUs from '../components/sections/WhyUs'
import TechStack from '../components/sections/TechStack'
import Projects from '../components/sections/Projects'
import CallToAction from '../components/sections/CallToAction'

export default function Home() {
  return (
    <>
      <Seo />
      <Hero />
      <Intro />
      <Showreel />
      <Products />
      <Services />
      <Approach />
      <WhyUs />
      <TechStack />
      <Projects />
      <CallToAction />
    </>
  )
}

import Seo from '../components/ui/Seo'
import PageHeader from '../components/layout/PageHeader'
import Intro from '../components/sections/Intro'
import Approach from '../components/sections/Approach'
import WhyUs from '../components/sections/WhyUs'
import TechStack from '../components/sections/TechStack'
import CallToAction from '../components/sections/CallToAction'

export default function About() {
  return (
    <>
      <Seo
        title="Company"
        description="Kurusha Labs is a product engineering company that builds its own digital products and delivers custom software and technology solutions."
      />
      <PageHeader
        label="Company"
        title="A product engineering"
        accent="company at heart."
        lead="We build our own products and partner with businesses to build theirs — with the same standards for design, engineering and long-term ownership."
      />
      <Intro label="Who we are" />
      <Approach label="Our approach" />
      <WhyUs label="Why Kurusha Labs" />
      <TechStack label="Technology stack" />
      <CallToAction label="Let’s talk" />
    </>
  )
}

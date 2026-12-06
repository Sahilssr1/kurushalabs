import Seo from '../components/ui/Seo'
import Hero from '../components/hero/Hero'
import Work from '../components/sections/Work'
import WhatWeDo from '../components/sections/WhatWeDo'
import Process from '../components/sections/Process'
import StackStrip from '../components/sections/StackStrip'

export default function Home() {
  return (
    <>
      <Seo />
      <Hero />
      <Work />
      <WhatWeDo />
      <Process />
      <StackStrip />
    </>
  )
}

import Seo from '../components/ui/Seo'
import Hero from '../components/hero/Hero'
import Manifesto from '../components/sections/Manifesto'
import Showcase from '../components/sections/Showcase'
import Statement from '../components/sections/Statement'
import Mission from '../components/sections/Mission'
import Lines from '../components/sections/Lines'
import Split from '../components/sections/Split'

export default function Home() {
  return (
    <>
      <Seo />
      <Hero />
      <Manifesto />
      <Showcase />
      <Statement />
      <Mission />
      <Lines />
      <Split />
    </>
  )
}

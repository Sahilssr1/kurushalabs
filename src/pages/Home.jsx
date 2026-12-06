import Seo from '../components/ui/Seo'
import Hero from '../components/hero/Hero'
import Ticker from '../components/sections/Ticker'
import Statement from '../components/sections/Statement'
import Collage from '../components/sections/Collage'
import Split from '../components/sections/Split'
import Lines from '../components/sections/Lines'

export default function Home() {
  return (
    <>
      <Seo />
      <Hero />
      <Ticker />
      <Statement />
      <Collage />
      <Split />
      <Lines />
    </>
  )
}

import RevealController from './components/home/RevealController'
import SiteNav from './components/home/SiteNav'
import Hero from './components/home/Hero'
import OperatingAtScale from './components/home/OperatingAtScale'
import Outcomes from './components/home/Outcomes'
import HowILead from './components/home/HowILead'
import TrackRecord from './components/home/TrackRecord'
import Range from './components/home/Range'
import Writing from './components/home/Writing'
import Book from './components/home/Book'
import SiteFooter from './components/home/SiteFooter'

// Homepage — sections run in narrative order on the dark Ice Core canvas;
// Outcomes and Writing are the light bands.
export default function Home() {
  return (
    <div
      id='top'
      data-tone='dark'
      className='font-hanken bg-ice-bg text-ice-body text-[17px] leading-[1.6] antialiased overflow-x-clip'>
      <RevealController />
      <SiteNav />
      <main>
        <Hero />
        <OperatingAtScale />
        <Outcomes />
        <HowILead />
        <TrackRecord />
        <Range />
        <Writing />
        <Book />
      </main>
      <SiteFooter />
    </div>
  )
}

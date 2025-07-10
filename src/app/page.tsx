import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import MenuSection from '@/components/MenuSection'
import AboutSection from '@/components/AboutSection'
import EventsSection from '@/components/EventsSection'
import LocationSection from '@/components/LocationSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="container">
      <Navbar />
      <HeroSection />
      <MenuSection />
      <AboutSection />
      <EventsSection />
      <LocationSection />
      <Footer />
    </div>
  )
}

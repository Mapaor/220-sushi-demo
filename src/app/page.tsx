import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import MenuSection from '@/components/MenuSection'
import AboutSection from '@/components/AboutSection'
import ProcessSection from '@/components/ProcessSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="container">
      <Navbar />
      <HeroSection />
      <MenuSection />
      <AboutSection />
      <ProcessSection />
      <ContactSection />
      <Footer />
    </div>
  )
}

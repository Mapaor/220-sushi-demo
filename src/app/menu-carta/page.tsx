import Footer from "@/components/Footer";
import MenuCarta from "@/components/MenuCarta";
import Navbar from '@/components/Navbar'

export default function Home() {
  return (
    <div className="container">
      <Navbar />
      <MenuCarta />
      <Footer />
    </div>
  )
}
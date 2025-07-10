import styles from './HeroSection.module.css'

export default function HeroSection() {
  return (
    <section 
      id="home" 
      className={`relative bg-cover bg-center text-black flex items-center justify-center ${styles.heroSection}`}
      style={{ backgroundImage: "url('/sushi-bg.jpg')" }}
    >
      <div className={`absolute inset-0 ${styles.heroOverlay}`}></div>
      <div className={`relative z-10 ${styles.heroContent}`}>
        <h1 className="text-black">220 Sushi</h1>
        <p className={`${styles.heroSubtitle} text-gray-600`}>Restaurant de sushi tradicional a Sant Feliu de Guíxols</p>
      </div>
    </section>
  )
}

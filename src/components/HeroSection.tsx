import styles from './HeroSection.module.css'

export default function HeroSection() {
  return (
    <section 
      id="home" 
      className={`relative bg-cover bg-center text-white flex items-center justify-center ${styles.heroSection}`}
      style={{ backgroundImage: "url('/sushi-bg.jpg')" }}
    >
      <div className={`absolute inset-0 ${styles.heroOverlay}`}></div>
      <div className={`relative z-10 ${styles.heroContent}`}>
        <h1>Umi Sushi</h1>
        <p className={styles.heroSubtitle}>Japanese traditional restaurant in Vancouver</p>
      </div>
    </section>
  )
}

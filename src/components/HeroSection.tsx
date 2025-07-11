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
        <div className={styles.heroTextWrapper}>
          <h1 className={styles.heroTitle}>220 Sushi</h1>
          <div className={styles.heroDivider}></div>
          <p className={styles.heroSubtitle}>Restaurant de sushi tradicional</p>
          <p className={styles.heroLocation}>Sant Feliu de Guíxols</p>
        </div>
      </div>
    </section>
  )
}

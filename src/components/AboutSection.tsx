import Image from 'next/image'
import styles from './AboutSection.module.css'

export default function AboutSection() {
  return (
    <section id="about" className={`${styles.aboutSection} min-h-screen`}>
      <div className={styles.sectionContainer}>
        <h2 className={`${styles.sectionTitle} text-black`}>Sobre nosaltres</h2>
        <div className={styles.aboutGrid}>
          {/* Image area */}
          <div className={styles.aboutImageContainer}>
            <Image 
              src="/sushi-chef.jpeg" 
              alt="Mestre xef de sushi a 220 Sushi" 
              width={400} 
              height={400} 
              className={styles.aboutImage}
            />
          </div>

          {/* Content area */}
          <div className={styles.aboutContent}>
            <div className={styles.aboutHeader}>
              <Image 
                src="/logo-black-umi-sushi.png" 
                alt="220 Sushi logo" 
                width={64} 
                height={64} 
                className={styles.aboutLogoSize}
              />
              <h3 className={styles.aboutTitle}>Umi Sushi 海鮨</h3>
            </div>
            <p className={styles.aboutText}>
              220 Sushi és un restaurant tradicional japonès de sushi a Sant Feliu de Guíxols.
              A través de la millora contínua i l&apos;evolució, 220 Sushi té com a objectiu
              oferir una cuina deliciosa i creativa que sigui fresca, saludable, feta
              amb cura i integritat dels ingredients. El nostre restaurant es troba al
              centre de Sant Feliu de Guíxols i té com a objectiu oferir els millors serveis per als
              clients.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

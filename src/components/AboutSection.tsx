import Image from 'next/image'
import styles from './AboutSection.module.css'

export default function AboutSection() {
  return (
    <section id="about" className={`${styles.aboutSection} min-h-screen`}>
      <div className={styles.sectionContainer}>
        <h2 className={`${styles.sectionTitle} text-black`}>About</h2>
        <div className={styles.aboutGrid}>
          {/* Image area */}
          <div className={styles.aboutImageContainer}>
            <Image 
              src="/sushi-chef.jpeg" 
              alt="Master sushi chef at Umi Sushi" 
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
                alt="Umi Sushi logo" 
                width={64} 
                height={64} 
                className={styles.aboutLogoSize}
              />
              <h3 className={styles.aboutTitle}>Umi Sushi 海鮨</h3>
            </div>
            <p className={styles.aboutText}>
              Umi Sushi is a Japanese traditional sushi restaurant in Vancouver.
              Through continuous improvement and evolution, Umi Sushi aims to
              offer delicious and creative cuisine that is fresh, healthy, made
              with care, and integrity of ingredients. Our restaurant is in the
              center of Vancouver and aims to give the better services for the
              clients.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

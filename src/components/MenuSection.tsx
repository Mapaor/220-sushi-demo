import Image from 'next/image'
import styles from './MenuSection.module.css'

export default function MenuSection() {
  const menuItems = [
    { name: 'Lluç ／ 秋刀魚', image: '/sushi/sanma.jpg', alt: 'Sushi de lluç - preparació tradicional japonesa' },
    { name: 'Verat / 鯵', image: '/sushi/aji.jpg', alt: 'Sushi de verat - fresc i expertament preparat' },
    { name: 'Areng / 鰊', image: '/sushi/nishin.jpg', alt: 'Sushi d\'areng - delícia de temporada' },
    { name: 'Gamba / 海老', image: '/sushi/shrimp.jpg', alt: 'Sushi de gamba - dolç i tendre' }
  ]

  return (
    <section id="menu" className={`${styles.menuSection} min-h-screen`}>
      <div className="section-container">
        <h2 className={styles.sectionTitle}>Menú</h2>
        <div className={styles.menuGrid}>
          {menuItems.map((item, index) => (
            <div key={index} className={styles.menuItem}>
              <h3 className={styles.menuItemTitle}>
                {item.name}
              </h3>
              <Image 
                src={item.image} 
                alt={item.alt} 
                width={400} 
                height={250} 
                className={styles.menuImage}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

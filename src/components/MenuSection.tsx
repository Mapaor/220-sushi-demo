import Image from 'next/image'
import styles from './MenuSection.module.css'

export default function MenuSection() {
  const menuItems = [
    { name: 'Pike ／ 秋刀魚', image: '/sushi/sanma.jpg', alt: 'Pike sushi - traditional Japanese preparation' },
    { name: 'Mackerel / 鯵', image: '/sushi/aji.jpg', alt: 'Mackerel sushi - fresh and expertly prepared' },
    { name: 'Herring / 鰊', image: '/sushi/nishin.jpg', alt: 'Herring sushi - seasonal delicacy' },
    { name: 'Shrimp / 海老', image: '/sushi/shrimp.jpg', alt: 'Shrimp sushi - sweet and tender' }
  ]

  return (
    <section id="menu" className={`${styles.menuSection} min-h-screen`}>
      <div className="section-container">
        <h2 className={styles.sectionTitle}>Menu</h2>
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

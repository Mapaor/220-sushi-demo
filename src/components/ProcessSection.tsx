import Image from 'next/image'
import styles from './ProcessSection.module.css'

export default function ProcessSection() {
  const processHighlights = [
    {
      title: 'Ingredients de qualitat',
      image: '/elaboracio-1.jpg',
      alt: 'Ingredients frescos de la millor qualitat',
      description: 'Escollim sols proveïdors de la millor qualitat.'
    },
    {
      title: 'Confecció amb cura',
      image: '/elaboracio-2.jpg',
      alt: 'Confecció de sushi amb cura',
      description: 'Preparem a mà i al moment cada un dels plats amb la màxima cura i dedicació.'
    },
    {
      title: 'Presentació elegant',
      image: '/elaboracio-3.jpg',
      alt: 'Presentació de sushi de manera elegant',
      description: "El producte final es serveix mantenint l'essència de la cuina tradicional japonesa però amb un acabat final més modern i elegant."
    }
  ]

  return (
    <section id="process" className={`${styles.processSection} min-h-screen`}>
      <div className={styles.sectionContainer}>
        <h2 className={styles.sectionTitle}>Procés d&apos;Elaboració</h2>
        <div className={styles.processGrid}>
          {processHighlights.map((process, index) => (
            <div key={index} className={styles.eventCard}>
              <Image 
                src={process.image} 
                alt={process.alt} 
                width={400} 
                height={240} 
                className={styles.eventImage}
              />
              <h3 className={styles.eventTitle}>
                {process.title}
              </h3>
              <p className={styles.eventDescription}>
                {process.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import Image from 'next/image'
import styles from './EventsSection.module.css'

export default function EventsSection() {
  const events = [
    {
      title: 'Taller de Preparació',
      image: '/sushi-preparation.jpg',
      alt: 'Taller de preparació de sushi - aprèn tècniques tradicionals',
      description: 'En aquest esdeveniment únic, aprendrem com escollir els ingredients més frescos. També ensenyarem quina és la millor manera de tallar el peix. Al final, us proporcionem la millor manera de condimentar.'
    },
    {
      title: 'Taller de Presentació',
      image: '/plating.jpg',
      alt: 'Taller de presentació de sushi - art de la presentació',
      description: 'En aquest esdeveniment, aprendrem junts com presentar el vostre plat. Quin plat utilitzar, com col·locar el menjar al plat i més consells increïbles per dissenyar el plat no només per proporcionar menjar sinó crear una experiència completa sobre la cultura i el menjar japonès.'
    },
    {
      title: 'Taller de Servei',
      image: '/Serving.jpg',
      alt: 'Taller de servei tradicional japonès',
      description: 'En aquests esdeveniments, us ensenyarem com crear un ambient que mostri algunes tradicions i cultures japoneses per als clients.'
    }
  ]

  return (
    <section id="events" className={`${styles.eventsSection} min-h-screen`}>
      <div className={styles.sectionContainer}>
        <h2 className={styles.sectionTitle}>Esdeveniments</h2>
        <div className={styles.eventsGrid}>
          {events.map((event, index) => (
            <div key={index} className={styles.eventCard}>
              <Image 
                src={event.image} 
                alt={event.alt} 
                width={400} 
                height={240} 
                className={styles.eventImage}
              />
              <h3 className={styles.eventTitle}>
                {event.title}
              </h3>
              <p className={styles.eventDescription}>
                {event.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

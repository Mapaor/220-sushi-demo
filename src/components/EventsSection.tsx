import Image from 'next/image'
import styles from './EventsSection.module.css'

export default function EventsSection() {
  const events = [
    {
      title: 'Preparation Workshop',
      image: '/sushi-preparation.jpg',
      alt: 'Sushi preparation workshop - learn traditional techniques',
      description: 'In this unique event, we are going to learn how to choose the freshest ingredients. We are also going to teach how is the best way to cut the fish. In the end, we provide you with the best way to seasoning.'
    },
    {
      title: 'Plating Workshop',
      image: '/plating.jpg',
      alt: 'Sushi plating workshop - art of presentation',
      description: 'On this event, we are going to learn together how to plate your dish. What plate to use, how to arrange food on the plate and more incredible tips on designing the plate not only to provide food but create an entire experience about Japanese food and culture.'
    },
    {
      title: 'Serving Workshop',
      image: '/Serving.jpg',
      alt: 'Traditional Japanese serving workshop',
      description: 'On these events, we are going to teach you how to create an environment that shows a few Japanese traditions and cultures for customers.'
    }
  ]

  return (
    <section id="events" className={`${styles.eventsSection} min-h-screen`}>
      <div className={styles.sectionContainer}>
        <h2 className={styles.sectionTitle}>Events</h2>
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

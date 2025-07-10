import styles from './LocationSection.module.css'

export default function LocationSection() {
  return (
    <section id="location" className={`${styles.locationSection} min-h-screen`}>
      <div className={styles.sectionContainer}>
        <h2 className={`${styles.sectionTitle} text-black`}>Location</h2>
        <div className={styles.locationGrid}>
          {/* Map area */}
          <div className={styles.mapContainer}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2602.7583507082445!2d-123.12211528467954!3d49.28097597881311!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5486717fb6b39997%3A0x76ae673edebc6904!2s816%20Granville%20St%2C%20Vancouver%2C%20BC%20V6Z%201K3!5e0!3m2!1sen!2sca!4v1567143854069!5m2!1sen!2sca"
              className={styles.mapIframe}
              allowFullScreen
              loading="lazy"
              title="Umi Sushi Location Map"
            ></iframe>
          </div>

          {/* Info area */}
          <div className={styles.locationInfo}>
            <div className={styles.infoGrid}>
              {/* Hours */}
              <div className={styles.infoItem}>
                <h3 className={styles.infoTitle}>Hours</h3>
                <p className={styles.infoText}>10:30 am ~ 1:00 pm (L.O 12:30 pm)</p>
                <p className={styles.infoText}>6:30 pm ~ 11:00 pm (L.O 10:30 pm)</p>
              </div>

              {/* Access */}
              <div className={styles.infoItem}>
                <h3 className={styles.infoTitle}>Access</h3>
                <p className={styles.infoText}>
                  3 min by foot from Granville station or Vancouver City Centre station
                </p>
              </div>

              {/* Regular Holiday */}
              <div className={styles.infoItem}>
                <h3 className={styles.infoTitle}>Regular Holiday</h3>
                <p className={styles.infoText}>Tuesday</p>
                <p className={styles.infoText}>Six days a week</p>
                <p className={styles.infoText}>Closed during new year and end of year</p>
                <p className={styles.infoText}>The exact dates will be advised</p>
              </div>

              {/* Seats */}
              <div className={styles.infoItem}>
                <h3 className={styles.infoTitle}>Seats</h3>
                <p className={styles.infoText}>Counter: 11 seats</p>
                <p className={styles.infoText}>2 private rooms (2-5 people)</p>
              </div>

              {/* Address */}
              <div className={`${styles.infoItem} ${styles.addressItem}`}>
                <h3 className={styles.infoTitle}>Address</h3>
                <p className={styles.infoText}>811 Granville St, Vancouver, BC, V6Z 1K3</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

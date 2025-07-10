import styles from './LocationSection.module.css'

export default function LocationSection() {
  return (
    <section id="location" className={`${styles.locationSection} min-h-screen`}>
      <div className={styles.sectionContainer}>
        <h2 className={`${styles.sectionTitle} text-black`}>Ubicació</h2>
        <div className={styles.locationGrid}>
          {/* Map area */}
          <div className={styles.mapContainer}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2602.7583507082445!2d-123.12211528467954!3d49.28097597881311!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5486717fb6b39997%3A0x76ae673edebc6904!2s816%20Granville%20St%2C%20Vancouver%2C%20BC%20V6Z%201K3!5e0!3m2!1sen!2sca!4v1567143854069!5m2!1sen!2sca"
              className={styles.mapIframe}
              allowFullScreen
              loading="lazy"
              title="Mapa d'ubicació d'Umi Sushi"
            ></iframe>
          </div>

          {/* Info area */}
          <div className={styles.locationInfo}>
            <div className={styles.infoGrid}>
              {/* Horaris */}
              <div className={styles.infoItem}>
                <h3 className={styles.infoTitle}>Horaris</h3>
                <p className={styles.infoText}>10:30 am ~ 1:00 pm (L.O 12:30 pm)</p>
                <p className={styles.infoText}>6:30 pm ~ 11:00 pm (L.O 10:30 pm)</p>
              </div>

              {/* Accés */}
              <div className={styles.infoItem}>
                <h3 className={styles.infoTitle}>Accés</h3>
                <p className={styles.infoText}>
                  10 min a peu de l&apos;estació de busos de Sant Feliu de Guíxols.
                </p>
              </div>

              {/* Vacances regulars */}
              <div className={styles.infoItem}>
                <h3 className={styles.infoTitle}>Vacances regulars</h3>
                <p className={styles.infoText}>Dimarts</p>
                <p className={styles.infoText}>Sis dies a la setmana</p>
                <p className={styles.infoText}>Tancat durant any nou i final d&apos;any</p>
                <p className={styles.infoText}>Les dates exactes seran comunicades</p>
              </div>

              {/* Places */}
              <div className={styles.infoItem}>
                <h3 className={styles.infoTitle}>Places</h3>
                <p className={styles.infoText}>Barra: 11 places</p>
                <p className={styles.infoText}>2 sales privades (2-5 persones)</p>
              </div>

              {/* Adreça */}
              <div className={`${styles.infoItem} ${styles.addressItem}`}>
                <h3 className={styles.infoTitle}>Adreça</h3>
                <p className={styles.infoText}>220, Carrer Major, Sant Feliu de Guíxols</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

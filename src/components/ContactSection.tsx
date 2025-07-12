import styles from './ContactSection.module.css'
import ReservaForm from './ReservaForm'

export default function ContactSection() {
  return (
    <section id="contact" className={`${styles.contactSection} min-h-screen`}>
      <div className={styles.sectionContainer}>
        <h2 className={`${styles.sectionTitle} text-black`}>Ubicació</h2>
        <div className={styles.locationGrid}>
          {/* Map area */}
          <div className={styles.mapContainer}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2992.439885770126!2d3.028358415422035!3d41.78186607923113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12bb077baa29afe1%3A0xe62eaf911028ae88!2s220%20sushi!5e0!3m2!1sca!2ses!4v1718039650000!5m2!1sca!2ses"
              className={styles.mapIframe}
              allowFullScreen
              loading="lazy"
              title="Mapa d'ubicació de 220 Sushi"
            ></iframe>
          </div>

          {/* Info area */}
          <div className={styles.locationInfo}>
            <div className={styles.infoGrid}>
                {/* Horari */}
                <div className={styles.infoItemHorari}>
                <h3 className={styles.infoTitle}>Horari</h3>
                <table className={`${styles.infoText} w-full`}>
                  <tbody>
                    <tr className="align-top h-10">
                      <td className="py-2 pr-4 w-20">Dilluns</td>
                      <td className="py-2 pr-8 w-24">19:00–0:00</td>
                      <td className="py-2 pr-4 w-20">Divendres</td>
                      <td className="py-2 w-24">
                        12:30–16:00<br />
                        19:30–0:00
                      </td>
                    </tr>
                    <tr className="align-top h-10">
                      <td className="py-2 pr-4 w-20">Dimarts</td>
                      <td className="py-2 pr-8 w-24">19:00–0:00</td>
                      <td className="py-2 pr-4 w-20">Dissabte</td>
                      <td className="py-2 w-24">
                        12:30–16:00<br />
                        19:30–0:00
                      </td>
                    </tr>
                    <tr className="align-top h-10">
                      <td className="py-2 pr-4 w-20">Dimecres</td>
                      <td className="py-2 pr-8 w-24">19:30–0:00</td>
                      <td className="py-2 pr-4 w-20">Diumenge</td>
                      <td className="py-2 w-24">
                        12:30–16:00<br />
                        19:30–0:00
                      </td>
                    </tr>
                    <tr className="align-top h-10">
                      <td className="py-2 pr-4 w-20">Dijous</td>
                      <td className="py-2 pr-8 w-24">19:30–0:00</td>
                      <td className="py-2 pr-4 w-20"></td>
                      <td className="py-2 w-24"></td>
                    </tr>
                  </tbody>
                </table>
                </div>

              {/* Adreça */}
              <div className={styles.separador}></div>
              <div className={`${styles.addressItem}`}>
                <h3 className={styles.infoTitle}>Adreça</h3>
                <p className={styles.infoText}>Carrer Major, 30, 17220 Sant Feliu de Guíxols, Girona</p>
              </div>
            </div>
          </div>
        </div>
        <h2 className={`${styles.sectionTitle} text-black`}>Fes la teva reserva</h2>
        <div className={styles.reservationGrid}>
          {/* Reservation Form */}
          <ReservaForm />

          {/* Contact Information */}
          <div className={styles.contactInfo}>
            <div className={styles.contactItem}>
              <h3 className={styles.contactTitle}>Telèfon</h3>
              <p className={styles.contactText}>
                <a href="tel:+34972820347">+34 683 55 79 56</a>
              </p>
            </div>
            
            <div className={styles.contactItem}>
              <h3 className={styles.contactTitle}>Correu electrònic</h3>
              <p className={styles.contactText}>
                <a href="mailto:info@220sushi.com">info@220sushi.com</a>
              </p>
            </div>
            
            <div className={styles.contactItem}>
              <h3 className={styles.contactTitle}>Xarxes socials</h3>
              <div className={styles.socialLinks}>
                <a href="https://www.instagram.com/220sushi" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                  Instagram
                </a>
                <a href="https://www.facebook.com/p/220-sushi-100083044643031" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                  Facebook
                </a>
                <a href="https://www.tripadvisor.es/Restaurant_Review-g1028217-d27284886-Reviews-220_Sushi-Sant_Feliu_de_Guixols_Costa_Brava_Province_of_Girona_Catalonia.html" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                  TripAdvisor
                </a>
                <a href="https://www.google.com/maps/place/220+sushi/@41.7818661,3.0283584,17z/data=!4m8!3m7!1s0x12bb077baa29afe1:0xe62eaf911028ae88!8m2!3d41.7818621!4d3.0309333!9m1!1b1!16s%2Fg%2F11rzb9xb1d?entry=ttu&g_ep=EgoyMDI1MDcwOC4wIKXMDSoASAFQAw%3D%3D&review=1" className={styles.socialLink}>
                  Ressenyes de Google Maps
                </a>
              </div>
            </div>

            <div className={`${styles.contactItem} ${styles.notesContainer}`}>
              <h3 className={styles.contactTitle}>Notes importants</h3>
              <div className={`${styles.notesItem}`}>
              <ul className={styles.notesList}>
                <li>Les reserves es confirmen per telèfon o correu</li>
                <li>Política de cancel·lació: 24h d&apos;anticipació</li>
                <li>Grups de més de 6 persones, contacteu directament</li>
                <li>Menús especials disponibles per a grups</li>
              </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

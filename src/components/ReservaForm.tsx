import styles from './ReservaForm.module.css'

export default function ReservaForm() {
  return (
    <div className={styles.formContainer}>
      <form className={styles.reservationForm}>
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.formLabel}>Nom complet</label>
          <input
            type="text"
            id="name"
            name="name"
            className={styles.formInput}
            required
          />
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.formLabel}>Correu electrònic</label>
          <input
            type="email"
            id="email"
            name="email"
            className={styles.formInput}
            required
          />
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="phone" className={styles.formLabel}>Telèfon</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className={styles.formInput}
            required
          />
        </div>
        
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label htmlFor="date" className={styles.formLabel}>Data</label>
            <input
              type="date"
              id="date"
              name="date"
              className={styles.formInput}
              required
            />
          </div>
          
          <div className={styles.formGroup}>
            <label htmlFor="time" className={styles.formLabel}>Hora</label>
            <select
              id="time"
              name="time"
              className={styles.formInput}
              required
            >
              <option value="">Selecciona una hora</option>
              <option value="12:30">12:30</option>
              <option value="13:00">13:00</option>
              <option value="13:30">13:30</option>
              <option value="14:00">14:00</option>
              <option value="14:30">14:30</option>
              <option value="15:00">15:00</option>
              <option value="19:00">19:00</option>
              <option value="19:30">19:30</option>
              <option value="20:00">20:00</option>
              <option value="20:30">20:30</option>
              <option value="21:00">21:00</option>
              <option value="21:30">21:30</option>
              <option value="22:00">22:00</option>
              <option value="22:30">22:30</option>
              <option value="23:00">23:00</option>
            </select>
          </div>
          
          <div className={styles.formGroup}>
            <label htmlFor="guests" className={styles.formLabel}>Persones</label>
            <select
              id="guests"
              name="guests"
              className={styles.formInput}
              required
            >
              <option value="">Número</option>
              <option value="1">1 persona</option>
              <option value="2">2 persones</option>
              <option value="3">3 persones</option>
              <option value="4">4 persones</option>
              <option value="5">5 persones</option>
              <option value="6">6 persones</option>
              <option value="7">7 persones</option>
              <option value="8">8 persones</option>
              <option value="more">Més de 8</option>
            </select>
          </div>
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="message" className={styles.formLabel}>Comentaris especials</label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className={styles.formTextarea}
            placeholder="Al·lèrgies, celebracions especials, preferències..."
          ></textarea>
        </div>
        
        <button type="submit" className={styles.submitButton}>
          Enviar reserva
        </button>
      </form>
    </div>
  )
}

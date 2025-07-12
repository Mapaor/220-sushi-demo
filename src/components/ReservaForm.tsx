'use client'

import { useState } from 'react'
import styles from './ReservaForm.module.css'

interface FormData {
  name: string
  email: string
  phone: string
  date: string
  time: string
  guests: string
  message: string
}

export default function ReservaForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '',
    message: ''
  })
  
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Resetear missatges anteriors
    setMessage('')
    setMessageType('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/send-reservation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (response.ok) {
        setMessage('Reserva enviada correctament! Rebràs un correu de confirmació aviat.')
        setMessageType('success')
        // Resetear el formulari
        setFormData({
          name: '',
          email: '',
          phone: '',
          date: '',
          time: '',
          guests: '',
          message: ''
        })
      } else {
        setMessage(result.error || 'Hi ha hagut un error. Si us plau, torna-ho a intentar.')
        setMessageType('error')
      }
    } catch (error) {
      console.error('Error:', error)
      setMessage('Hi ha hagut un error de connexió. Si us plau, torna-ho a intentar.')
      setMessageType('error')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={styles.formContainer}>
      <form className={styles.reservationForm} onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.formLabel}>Nom complet</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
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
            value={formData.email}
            onChange={handleChange}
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
            value={formData.phone}
            onChange={handleChange}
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
              value={formData.date}
              onChange={handleChange}
              className={styles.formInput}
              min={new Date().toISOString().split('T')[0]}
              required
            />
          </div>
          
          <div className={styles.formGroup}>
            <label htmlFor="time" className={styles.formLabel}>Hora</label>
            <select
              id="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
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
              value={formData.guests}
              onChange={handleChange}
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
            value={formData.message}
            onChange={handleChange}
            className={styles.formTextarea}
            placeholder="Al·lèrgies, celebracions especials, preferències..."
          ></textarea>
        </div>
        
        <button 
          type="submit" 
          className={styles.submitButton}
          disabled={isLoading}
        >
          {isLoading ? (
            <span className={styles.loading}>
              <span className={styles.spinner}></span>
              Enviant...
            </span>
          ) : (
            'Enviar reserva'
          )}
        </button>

        {message && (
          <div className={`${styles.message} ${messageType === 'success' ? styles.successMessage : styles.errorMessage}`}>
            {message}
          </div>
        )}
      </form>
    </div>
  )
}

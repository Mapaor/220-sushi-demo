'use client'
import styles from './MenuSection.module.css'

export default function MenuSection() {
  return (
    <section id="menu" className={`${styles.menuSection} min-h-screen`}>
      <div className="section-container">
        <h2 className={styles.sectionTitle}>Menú Destacat</h2>
        <button 
          onClick={() => { window.location.href = '/menu-carta' }}
          className={styles.menuButton}
        >
          Vés al menú sencer
        </button>
      </div>
    </section>
  )
}

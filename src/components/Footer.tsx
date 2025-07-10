import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footerSection}>
      <p className={styles.footerText}>
        Umi Sushi &copy; 2019 All rights reserved.
      </p>
    </footer>
  )
}

'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  const scrollToSection = (sectionId: string) => {
    // Check if we're on the homepage
    if (pathname === '/') {
      // We're on the homepage, scroll to the section
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      // We're on a subpage, navigate to homepage with anchor
      router.push(`/#${sectionId}`)
    }
    closeMenu()
  }

  const navItems = [
    { id: 'home', label: 'Inici' },
    { id: 'menu', label: 'Menú' },
    { id: 'about', label: 'Sobre nosaltres' },
    { id: 'process', label: 'Elaboració' },
    { id: 'contact', label: 'Contacte' },
  ]

  return (
    <header className={`bg-white text-black border-b border-gray-200 sticky top-0 z-50 ${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className="flex items-center justify-between h-full px-8 max-w-7xl mx-auto">
        {/* Logo area */}
        <button
          className={`flex items-center gap-3 focus:outline-none ${styles.logoContainer}`}
          onClick={() => scrollToSection('home')}
          aria-label="Torna a l'inici"
          style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
        >
          <span className="text-xl font-bold tracking-tight text-gray-800 select-none">
            220
          </span>
          <span className="rounded-full overflow-hidden border border-gray-300 shadow-sm bg-white">
            <Image
              src="/logo.jpg"
              alt="220 Sushi logo"
              width={44}
              height={44}
              className={styles.logoSize}
              priority
            />
          </span>
          <span className="text-xl font-bold tracking-tight text-gray-800 select-none">
            Sushi
          </span>
        </button>

        {/* Desktop Navigation - Always visible on large screens */}
        <nav className={styles.desktopNav}>
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li key={item.id} className={styles.navItem}>
                <button 
                  onClick={() => scrollToSection(item.id)}
                  className={styles.navLink}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile hamburger menu - Only visible on small screens */}
        <div className={styles.mobileMenuButton}>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`${styles.hamburger} ${isMenuOpen ? styles.active : ''}`}
            aria-label="Alternar menú de navegació"
          >
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
          </button>
        </div>
      </div>

      {/* Mobile menu overlay and menu - Only for mobile */}
      {isMenuOpen && (
        <>
          <div 
            className={styles.mobileOverlay}
            onClick={closeMenu}
            aria-hidden="true"
          />
          <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.open : ''}`}>
            <div className={styles.mobileMenuHeader}>
              <span className={styles.mobileMenuTitle}>Navegació</span>
              <button 
                onClick={closeMenu}
                className={styles.closeButton}
                aria-label="Tancar menú"
              >
                ×
              </button>
            </div>
            <ul className={styles.mobileMenuList}>
              {navItems.map((item) => (
                <li key={item.id} className={styles.mobileMenuItem}>
                  <button 
                    onClick={() => scrollToSection(item.id)}
                    className={styles.mobileMenuLink}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </header>
  )
}

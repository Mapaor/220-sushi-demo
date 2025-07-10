'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    closeMenu()
  }

  const navItems = [
    { id: 'home', label: 'Inici' },
    { id: 'menu', label: 'Menú' },
    { id: 'about', label: 'Sobre nosaltres' },
    { id: 'events', label: 'Esdeveniments' },
    { id: 'location', label: 'Ubicació' },
  ]

  return (
    <header className={`bg-black text-white sticky top-0 z-50 ${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className="flex items-center justify-between h-full px-8 max-w-7xl mx-auto">
        {/* Logo area */}
        <div 
          className={`flex items-center ${styles.logoContainer}`}
          onClick={() => scrollToSection('home')}
        >
          <Image 
            src="/umi-sushi.png" 
            alt="220 Sushi logo" 
            width={40} 
            height={40} 
            className={`${styles.logoSize} mr-4`}
            priority
          />
          <span>220 Sushi</span>
        </div>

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

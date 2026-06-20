import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import LangSwitcher from './LangSwitcher';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.navContainer}`}>
        <a href="#hero" className={styles.logoLink}>
          <img src="/images/logo.png" alt="Logo" className={styles.navLogo} />
          <span className={styles.brandName}>เปรมนมสด</span>
        </a>

        <div className={styles.desktopMenu}>
          <a href="#hero" className={styles.navLink}>{t('nav.home')}</a>
          <a href="#atmosphere" className={styles.navLink}>{t('nav.atm')}</a>
          <a href="#menu" className={styles.navLink}>{t('nav.menu')}</a>
          <a href="#contact" className={styles.navLink}>{t('nav.contact')}</a>
        </div>

        <div className={styles.actions}>
          <LangSwitcher />
          <button 
            className={styles.mobileToggle} 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${mobileMenuOpen ? styles.open : ''}`}>
        <a href="#hero" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>{t('nav.home')}</a>
        <a href="#atmosphere" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>{t('nav.atm')}</a>
        <a href="#menu" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>{t('nav.menu')}</a>
        <a href="#contact" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>{t('nav.contact')}</a>
      </div>
    </nav>
  );
};

export default Navbar;

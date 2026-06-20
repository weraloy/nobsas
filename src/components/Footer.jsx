import React from 'react';
import styles from './Footer.module.css';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.waveContainer}>
        <svg viewBox="0 0 120 28" preserveAspectRatio="none" className={styles.wave}>
          <defs>
            <path id="wave" d="M0,28 C30,28 60,18 90,18 C120,18 120,28 120,28 L0,28 Z" />
          </defs>
          <use href="#wave" x="0" y="0" fill="#fff" opacity="0.3" />
          <use href="#wave" x="0" y="2" fill="#fff" opacity="0.6" />
          <use href="#wave" x="0" y="4" fill="#fff" />
        </svg>
      </div>

      <div className={styles.footerContent}>
        <div className={`container ${styles.footerGrid}`}>
          <div className={styles.brandInfo}>
            <div className={styles.logoWrapper}>
              <img src="/images/logo.png" alt="เปรมนมสด Logo" className={styles.footerLogo} />
            </div>
            <p 
              className={styles.brandDesc}
              dangerouslySetInnerHTML={{ __html: t('footer.desc') }}
            />
          </div>
          
          <div className={styles.contactInfo}>
            <h4>{t('footer.contact')}</h4>
            <ul>
              <li><span className={styles.icon}>📍</span> {t('footer.address')}</li>
              <li><span className={styles.icon}>📞</span> 08X-XXX-XXXX</li>
              <li><span className={styles.icon}>🕒</span> {t('footer.hours')}</li>
            </ul>
          </div>
          
          <div className={styles.socialLinks}>
            <h4>{t('footer.follow')}</h4>
            <div className={styles.socialIcons}>
              <a href="#" className={styles.socialBtn} aria-label="Facebook">🔵 Facebook</a>
              <a href="#" className={styles.socialBtn} aria-label="Instagram">📸 Instagram</a>
              <a href="#" className={styles.socialBtn} aria-label="TikTok">🎵 TikTok</a>
            </div>
          </div>
        </div>
      </div>
      
      <div className={styles.copyright}>
        <p>&copy; {new Date().getFullYear()} {t('footer.rights')}</p>
      </div>
    </footer>
  );
};

export default Footer;

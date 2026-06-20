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
            <div className={styles.mapContainer}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.5496464525895!2d100.52843467460627!3d13.745672297434771!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e2992c90a18eb5%3A0x818fb20dbde7320c!2sSiam%20Square!5e0!3m2!1sen!2sth!4v1718872583274!5m2!1sen!2sth" 
                width="100%" 
                height="150" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps"
              ></iframe>
            </div>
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

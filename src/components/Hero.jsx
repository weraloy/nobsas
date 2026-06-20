import React from 'react';
import styles from './Hero.module.css';
import { useLanguage } from '../contexts/LanguageContext';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="hero" className={styles.heroSection}>
      <div className={styles.overlay}></div>
      
      {/* Decorative Bubbles */}
      <div className={`${styles.bubble} ${styles.bubble1}`}></div>
      <div className={`${styles.bubble} ${styles.bubble2}`}></div>
      <div className={`${styles.bubble} ${styles.bubble3}`}></div>

      <div className={styles.content}>
        <div className={`${styles.logoContainer} animate-fade-in glass`}>
          <img src="/images/logo.png" alt="เปรมนมสด Logo" className={styles.logo} />
        </div>
        <h1 className={`${styles.title} animate-fade-in`} style={{ animationDelay: '0.2s' }}>
          {t('hero.title_part1')}<span className={styles.highlight}>{t('hero.title_highlight')}</span> <br /> {t('hero.title_part2')}
        </h1>
        <p 
          className={`${styles.subtitle} animate-fade-in`} 
          style={{ animationDelay: '0.4s' }}
          dangerouslySetInnerHTML={{ __html: t('hero.subtitle') }}
        />
        <div className="animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <a href="#delivery" className="btn-primary">
            <span className={styles.scooter}>🛵</span> {t('hero.cta')}
          </a>
        </div>
      </div>
      
      <div className={styles.shapeDivider}>
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118,130.85,133.5,204.6,128.5,248.5,125.5,291.6,114.5,321.39,56.44Z" className={styles.shapeFill}></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;

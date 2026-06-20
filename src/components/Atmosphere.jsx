import React from 'react';
import styles from './Atmosphere.module.css';
import { useLanguage } from '../contexts/LanguageContext';

const Atmosphere = () => {
  const { t } = useLanguage();
  
  const images = [
    '/images/atmosphere/492518988_2527277434278270_2006123765050258299_n.jpg',
    '/images/atmosphere/492549908_2527277360944944_1235157329857653281_n.jpg',
    '/images/atmosphere/461514505_2344750892530926_8616067714999523478_n.jpg',
    '/images/atmosphere/494147542_2529628654043148_5498278050551664507_n.jpg'
  ];

  return (
    <section id="atmosphere" className="section" style={{ backgroundColor: '#fff' }}>
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">{t('atm.title')}</h2>
          <p className="section-subtitle">{t('atm.subtitle')}</p>
        </div>
        
        <div className={styles.gallery}>
          {images.map((img, index) => (
            <div key={index} className={`${styles.galleryItem} float-hover`}>
              <img src={img} alt={`Atmosphere ${index + 1}`} loading="lazy" />
              <div className={styles.overlay}>
                <span>{t('atm.hover')}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Atmosphere;

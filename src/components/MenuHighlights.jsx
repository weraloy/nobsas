import React from 'react';
import styles from './MenuHighlights.module.css';
import { useLanguage } from '../contexts/LanguageContext';

const MenuHighlights = () => {
  const { t } = useLanguage();

  const menus = [
    { key: 'item.orange_jam', img: '/images/menu/492412841_2527023350970345_4918805182070823305_n.jpg' },
    { key: 'item.pink_milk', img: '/images/menu/493473120_2528534147485932_1438962868243656304_n.jpg' },
    { key: 'item.ovaltine', img: '/images/menu/493540617_2527023530970327_8570458719034524791_n.jpg' },
    { key: 'item.fries', img: '/images/menu/492942909_2528367987502548_811911000064678643_n.jpg' },
    { key: 'item.chocolate', img: '/images/menu/44318093_775478239458207_3282462492936110080_n.jpg' },
    { key: 'item.nuggets', img: '/images/menu/44342331_775477832791581_5534039281854578688_n.jpg' },
  ];

  return (
    <section id="menu" className="section" style={{ background: 'linear-gradient(135deg, #FFF0F5 0%, #FFE4E1 100%)' }}>
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">{t('menu.title')}</h2>
          <p className="section-subtitle">{t('menu.subtitle')}</p>
        </div>
        
        <div className={styles.grid}>
          {menus.map((item, index) => (
            <div key={index} className={`${styles.card} float-hover glass`}>
              <div className={styles.imageWrapper}>
                <img src={item.img} alt={t(item.key)} loading="lazy" />
                <div className={styles.badgeContainer}>
                  <div className={styles.badge}>{t('menu.badge')}</div>
                </div>
              </div>
              <div className={styles.cardBody}>
                <h3>{t(item.key)}</h3>
                <div className={styles.decorativeLine}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuHighlights;

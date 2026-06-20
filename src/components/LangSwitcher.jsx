import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './LangSwitcher.module.css';

const LangSwitcher = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <div className={styles.switcherContainer}>
      <button 
        className={`${styles.switchBtn} ${language === 'TH' ? styles.active : ''}`}
        onClick={() => language !== 'TH' && toggleLanguage()}
      >
        TH
      </button>
      <div className={styles.divider}>|</div>
      <button 
        className={`${styles.switchBtn} ${language === 'EN' ? styles.active : ''}`}
        onClick={() => language !== 'EN' && toggleLanguage()}
      >
        EN
      </button>
    </div>
  );
};

export default LangSwitcher;

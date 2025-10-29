import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const buttonStyle = {
    padding: '8px 12px',
    margin: '0 4px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '600',
    transition: 'all 0.2s ease',
  };

  const activeStyle = {
    ...buttonStyle,
    backgroundColor: '#66bb6a',
    color: '#0b0b0b',
  };

  const inactiveStyle = {
    ...buttonStyle,
    backgroundColor: '#333',
    color: '#e0e0e0',
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <span style={{ color: '#999', fontSize: '13px' }}>{t('language.switchTo')}:</span>
      <button
        onClick={() => changeLanguage('it')}
        style={i18n.language === 'it' ? activeStyle : inactiveStyle}
        aria-label="Switch to Italian"
      >
        {t('language.italian')}
      </button>
      <button
        onClick={() => changeLanguage('en')}
        style={i18n.language === 'en' ? activeStyle : inactiveStyle}
        aria-label="Switch to English"
      >
        {t('language.english')}
      </button>
    </div>
  );
};

export default LanguageSwitcher;

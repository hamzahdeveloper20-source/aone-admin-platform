import { createContext, useContext, useState, useMemo } from 'react';
import en from '../lang/en.json';
import ur from '../lang/ur.json';

const LanguageContext = createContext(null);
const STORAGE_KEY = 'aone-lang';

const dictionaries = { en, ur };

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem(STORAGE_KEY) || 'en');

  const value = useMemo(() => {
    const dict = dictionaries[lang] || en;
    const t = (key) => {
      const parts = key.split('.');
      let node = dict;
      for (const p of parts) {
        node = node?.[p];
      }
      return node ?? key;
    };
    const setLanguage = (next) => {
      setLang(next);
      localStorage.setItem(STORAGE_KEY, next);
    };
    return {
      lang,
      isRTL: lang === 'ur',
      t,
      setLanguage,
    };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

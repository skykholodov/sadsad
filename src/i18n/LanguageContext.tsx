import React, { createContext, useContext, useState, ReactNode } from 'react';
import { TRANSLATIONS } from './translations';
import { DATA_I18N } from './dataTranslations';
import { Advantage, Solution, Competency, CustomerSector, TeamMember } from '../types';

export type Lang = 'RU' | 'KZ' | 'EN';

export interface DataStruct {
  ADVANTAGES: Advantage[];
  SOLUTIONS: Solution[];
  COMPETENCIES: Competency[];
  CUSTOMERS: CustomerSector[];
  TEAM: TeamMember[];
}

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
  data: DataStruct;
}

export const LanguageContext = createContext<LanguageContextType>({
  lang: 'RU',
  setLang: () => {},
  t: (key) => key,
  data: DATA_I18N['RU'],
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>('RU');

  const t = (key: string) => {
    return TRANSLATIONS[lang]?.[key] || TRANSLATIONS['RU']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, data: DATA_I18N[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

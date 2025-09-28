import * as React from 'react';
import { createContext, useContext, ReactNode, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppSelector, useAppDispatch } from '../state/store';
import { setLanguage } from '../state/languageSlice';
import { SupportedLanguage } from '../state/languageSlice';

interface LocalizationContextType {
  language: SupportedLanguage;
  isRTL: boolean;
  t: (key: string, options?: any) => string;
  changeLanguage: (language: SupportedLanguage) => void;
  toggleLanguage: () => void;
}

const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined);

interface LocalizationProviderProps {
  children: ReactNode;
}

export const LocalizationProvider: React.FC<LocalizationProviderProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const { language, isRTL } = useAppSelector(state => state.language);
  const { t, i18n } = useTranslation();

  // Sync Redux state with i18n
  useEffect(() => {
    if (i18n.language !== language) {
      i18n.changeLanguage(language);
    }
  }, [language, i18n]);

  const changeLanguage = (newLanguage: SupportedLanguage) => {
    dispatch(setLanguage(newLanguage));
  };

  const toggleLanguage = () => {
    const newLanguage = language === 'en' ? 'ar' : 'en';
    dispatch(setLanguage(newLanguage));
  };

  const value: LocalizationContextType = {
    language,
    isRTL,
    t,
    changeLanguage,
    toggleLanguage,
  };

  return (
    <LocalizationContext.Provider value={value}>
      {children}
    </LocalizationContext.Provider>
  );
};

export const useLocalization = (): LocalizationContextType => {
  const context = useContext(LocalizationContext);
  if (context === undefined) {
    throw new Error('useLocalization must be used within a LocalizationProvider');
  }
  return context;
};

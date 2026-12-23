'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import enMessages from '@/messages/en.json';
import arMessages from '@/messages/ar.json';

type Locale = 'en' | 'ar';
type Messages = typeof enMessages;

interface LanguageContextType {
  locale: Locale;
  messages: Messages;
  setLocale: (locale: Locale) => void;
  dir: 'ltr' | 'rtl';
  t: (key: string) => string | any;
}

const messagesMap: Record<Locale, Messages> = {
  en: enMessages,
  ar: arMessages,
};

function getNestedValue(obj: any, path: string): any {
  return path.split('.').reduce((acc, part) => acc?.[part], obj);
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('virello-locale') as Locale | null;
    if (saved && ['en', 'ar'].includes(saved)) {
      setLocaleState(saved);
    } else {
      const browserLang = navigator.language.split('-')[0];
      if (browserLang === 'ar') {
        setLocaleState('ar');
      }
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = locale;
      localStorage.setItem('virello-locale', locale);
    }
  }, [locale, mounted]);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
  }, []);

  const t = useCallback(
    (key: string) => {
      const messages = messagesMap[locale];
      const value = getNestedValue(messages, key);
      return value ?? key;
    },
    [locale]
  );

  const contextValue = {
    locale,
    messages: messagesMap[locale],
    setLocale,
    dir: (locale === 'ar' ? 'rtl' : 'ltr') as 'ltr' | 'rtl',
    t,
  };

  return (
    <LanguageContext.Provider value={contextValue}>
      <div style={{ visibility: mounted ? 'visible' : 'hidden' }}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}

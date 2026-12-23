'use client';

import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

export default function LanguageSwitcher() {
  const { locale, setLocale, dir } = useLanguage();

  return (
    <div className="flex items-center gap-1 bg-light-bg rounded-xl p-1">
      <button
        onClick={() => setLocale('en')}
        className={`relative px-3 py-1.5 text-sm font-medium rounded-lg transition-all ${
          locale === 'en' ? 'text-primary' : 'text-muted-text hover:text-primary'
        }`}
      >
        {locale === 'en' && (
          <motion.div
            layoutId="langIndicator"
            className="absolute inset-0 bg-white rounded-lg shadow-sm"
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          />
        )}
        <span className="relative z-10">EN</span>
      </button>
      <button
        onClick={() => setLocale('ar')}
        className={`relative px-3 py-1.5 text-sm font-medium rounded-lg transition-all ${
          locale === 'ar' ? 'text-primary' : 'text-muted-text hover:text-primary'
        }`}
      >
        {locale === 'ar' && (
          <motion.div
            layoutId="langIndicator"
            className="absolute inset-0 bg-white rounded-lg shadow-sm"
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          />
        )}
        <span className="relative z-10">AR</span>
      </button>
    </div>
  );
}

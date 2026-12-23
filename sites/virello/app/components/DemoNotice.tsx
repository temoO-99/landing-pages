'use client';

import { useLanguage } from '@/hooks/useLanguage';

export default function DemoNotice() {
  const { locale } = useLanguage();

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] whitespace-nowrap rounded-full bg-secondary px-4 py-2 text-xs font-medium text-white shadow-lg ring-1 ring-white/20">
      {locale === 'ar' ? 'موقع تجريبي وليس شركة حقيقية' : 'Concept demo, not a real agency'}
    </div>
  );
}

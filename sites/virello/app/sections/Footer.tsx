'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Heart } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

export default function Footer() {
  const { t } = useLanguage();

  const services = t('footer.links.services') as string[] || [];
  const company = t('footer.links.company') as string[] || [];
  const resources = t('footer.links.resources') as string[] || [];

  return (
    <footer className="bg-primary text-white relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-accent-hover flex items-center justify-center text-white font-bold text-lg">
                V
              </div>
              <span className="text-xl font-bold tracking-tight">Virello</span>
            </div>
            <p className="text-white/60 leading-relaxed mb-6 max-w-sm">
              {t('footer.description')}
            </p>
            <p className="text-sm text-white/40 italic">
              {t('footer.tagline')}
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-6 text-white/90">{t('footer.services')}</h4>
            <ul className="space-y-3">
              {services.map((item, i) => (
                <li key={i}>
                  <a href="#services" className="text-white/60 hover:text-white transition-colors text-sm flex items-center gap-1 group">
                    {item}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-6 text-white/90">{t('footer.company')}</h4>
            <ul className="space-y-3">
              {company.map((item, i) => (
                <li key={i}>
                  <a href="#about" className="text-white/60 hover:text-white transition-colors text-sm flex items-center gap-1 group">
                    {item}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-6 text-white/90">{t('footer.resources')}</h4>
            <ul className="space-y-3">
              {resources.map((item, i) => (
                <li key={i}>
                  <a href="#" className="text-white/60 hover:text-white transition-colors text-sm flex items-center gap-1 group">
                    {item}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Virello. {t('footer.rights')}
          </p>
          <div className="flex items-center gap-2 text-white/40 text-sm">
            Crafted with <Heart size={14} className="text-red-400 fill-red-400" /> by Hatem Mohamed
          </div>
        </div>
      </div>
    </footer>
  );
}

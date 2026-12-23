'use client';

import { motion } from 'framer-motion';
import { Globe, Layout, Database, AppWindow, Palette, Workflow, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import ScrollReveal from '../components/ScrollReveal';

const icons = [Globe, Layout, Database, AppWindow, Palette, Workflow];

export default function Services() {
  const { t, dir } = useLanguage();

  const serviceItems = [
    { key: '0', icon: icons[0] },
    { key: '1', icon: icons[1] },
    { key: '2', icon: icons[2] },
    { key: '3', icon: icons[3] },
    { key: '4', icon: icons[4] },
    { key: '5', icon: icons[5] },
  ];

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal>
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">
              {t('services.label')}
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mt-4 mb-6">
              {t('services.headline')}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-muted-text">
              {t('services.description')}
            </p>
          </ScrollReveal>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceItems.map((service, i) => (
            <ScrollReveal key={service.key} delay={i * 0.1} direction="up">
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group relative p-8 rounded-2xl bg-light-bg border border-transparent hover:border-accent/20 transition-all duration-500 card-glow"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
                }}
              >
                {/* Glow border effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                    <service.icon className="w-7 h-7 text-accent group-hover:scale-110 group-hover:rotate-3 transition-transform" />
                  </div>

                  <h3 className="text-xl font-semibold text-primary mb-3">
                    {t(`services.items.${service.key}.title`)}
                  </h3>

                  <p className="text-muted-text leading-relaxed mb-6">
                    {t(`services.items.${service.key}.description`)}
                  </p>

                  <div className="flex items-center gap-2 text-accent font-medium text-sm group/link cursor-pointer">
                    {t('services.cta')}
                    <ArrowRight size={16} className={`group-hover/link:translate-x-1 transition-transform ${dir === 'rtl' ? 'rotate-180' : ''}`} />
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

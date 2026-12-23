'use client';

import { motion } from 'framer-motion';
import { Timer, Layers, Cpu, ShieldCheck, Headphones, Gauge } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import ScrollReveal from '../components/ScrollReveal';

const icons = [Timer, Layers, Cpu, ShieldCheck, Headphones, Gauge];

export default function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-light-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal>
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">
              {t('whyChooseUs.label')}
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mt-4 mb-6">
              {t('whyChooseUs.headline')}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-muted-text">
              {t('whyChooseUs.description')}
            </p>
          </ScrollReveal>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const Icon = icons[i];
            return (
              <ScrollReveal key={i} delay={i * 0.1} direction="up">
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-accent/20"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent/10 to-accent-hover/10 flex items-center justify-center mb-6 group-hover:from-accent/20 group-hover:to-accent-hover/20 transition-all">
                    <Icon className="w-7 h-7 text-accent group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-3">
                    {t(`whyChooseUs.features.${i}.title`)}
                  </h3>
                  <p className="text-muted-text leading-relaxed">
                    {t(`whyChooseUs.features.${i}.description`)}
                  </p>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

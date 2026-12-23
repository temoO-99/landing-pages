'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import AnimatedCounter from '../components/AnimatedCounter';
import ScrollReveal from '../components/ScrollReveal';

export default function Statistics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const { t } = useLanguage();

  const stats = [
    { key: '0', color: 'text-blue-500', bg: 'bg-blue-50' },
    { key: '1', color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { key: '2', color: 'text-violet-500', bg: 'bg-violet-50' },
    { key: '3', color: 'text-amber-500', bg: 'bg-amber-50' },
  ];

  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-10" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.key} delay={i * 0.1} direction="scale">
              <motion.div
                whileHover={{ y: -5 }}
                className="text-center p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
              >
                <div className={`text-4xl sm:text-5xl font-bold ${stat.color} mb-2`}>
                  <AnimatedCounter
                    target={parseInt(t(`statistics.items.${stat.key}.value`) || '0')}
                    suffix={t(`statistics.items.${stat.key}.suffix`) || ''}
                    duration={2.5}
                  />
                </div>
                <div className="text-white/70 text-sm font-medium">
                  {t(`statistics.items.${stat.key}.label`)}
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Search, Map, PenTool, Code, TestTube, Rocket } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import ScrollReveal from '../components/ScrollReveal';

const icons = [Search, Map, PenTool, Code, TestTube, Rocket];
const colors = [
  'from-blue-500 to-blue-600',
  'from-indigo-500 to-indigo-600',
  'from-violet-500 to-violet-600',
  'from-purple-500 to-purple-600',
  'from-fuchsia-500 to-fuchsia-600',
  'from-pink-500 to-pink-600',
];

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { t } = useLanguage();

  return (
    <section id="process" className="py-24 bg-light-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <ScrollReveal>
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">
              {t('process.label')}
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mt-4 mb-6">
              {t('process.headline')}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-muted-text">
              {t('process.description')}
            </p>
          </ScrollReveal>
        </div>

        {/* Timeline */}
        <div ref={ref} className="relative">
          {/* Progress line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2 hidden lg:block">
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-accent to-accent-hover"
              initial={{ height: '0%' }}
              animate={isInView ? { height: '100%' } : { height: '0%' }}
              transition={{ duration: 2, ease: 'easeOut' }}
            />
          </div>

          <div className="space-y-12 lg:space-y-0">
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const Icon = icons[i];
              const isEven = i % 2 === 0;

              return (
                <ScrollReveal key={i} delay={i * 0.15} direction={isEven ? 'left' : 'right'}>
                  <div className={`relative flex items-center gap-8 lg:gap-0 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex-col lg:items-center`}>
                    {/* Content */}
                    <div className={`lg:w-5/12 ${isEven ? 'lg:text-right lg:pr-12' : 'lg:text-left lg:pl-12'} text-center`}>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow"
                      >
                        <span className="text-4xl font-bold text-accent/20">
                          {t(`process.steps.${i}.number`)}
                        </span>
                        <h3 className="text-xl font-semibold text-primary mt-2 mb-3">
                          {t(`process.steps.${i}.title`)}
                        </h3>
                        <p className="text-muted-text">
                          {t(`process.steps.${i}.description`)}
                        </p>
                      </motion.div>
                    </div>

                    {/* Center node */}
                    <div className="hidden lg:flex lg:w-2/12 justify-center relative z-10">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={isInView ? { scale: 1 } : { scale: 0 }}
                        transition={{ delay: i * 0.3, type: 'spring', stiffness: 200 }}
                        className={`w-16 h-16 rounded-full bg-gradient-to-br ${colors[i]} flex items-center justify-center shadow-lg shadow-accent/20`}
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </motion.div>
                    </div>

                    {/* Spacer for other side */}
                    <div className="hidden lg:block lg:w-5/12" />
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

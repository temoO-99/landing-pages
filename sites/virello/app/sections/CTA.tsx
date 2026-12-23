'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import MagneticButton from '../components/MagneticButton';
import ScrollReveal from '../components/ScrollReveal';

export default function CTA() {
  const { t, dir } = useLanguage();

  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent-hover/15 rounded-full blur-[120px]" />
        <div className="absolute inset-0 grid-pattern opacity-10" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <ScrollReveal>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium mb-8"
          >
            <Sparkles size={16} className="text-accent" />
            Let&apos;s Build Together
          </motion.div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {t('cta.headline')}
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-lg sm:text-xl text-white/70 mb-12 max-w-2xl mx-auto">
            {t('cta.description')}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticButton href="#contact">
              <span className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent-hover text-white font-semibold rounded-xl transition-all shadow-lg shadow-accent/30 hover:shadow-accent/50 text-lg">
                {t('cta.primary')}
                <ArrowRight size={20} className={`${dir === 'rtl' ? 'rotate-180' : ''}`} />
              </span>
            </MagneticButton>
            <MagneticButton href="#contact">
              <span className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-all backdrop-blur-sm border border-white/20 text-lg">
                {t('cta.secondary')}
              </span>
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';
import { Target, Eye, Heart, Users, Award, Lightbulb } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import ScrollReveal from '../components/ScrollReveal';

export default function About() {
  const { t, dir } = useLanguage();

  const values = [
    { icon: Award, title: t('about.values.items.0.title'), text: t('about.values.items.0.text') },
    { icon: Lightbulb, title: t('about.values.items.1.title'), text: t('about.values.items.1.text') },
    { icon: Heart, title: t('about.values.items.2.title'), text: t('about.values.items.2.text') },
    { icon: Users, title: t('about.values.items.3.title'), text: t('about.values.items.3.text') },
  ];

  return (
    <section id="about" className="py-24 bg-light-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <ScrollReveal>
              <span className="text-accent font-semibold text-sm uppercase tracking-widest">
                {t('about.label')}
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mt-4 mb-6 leading-tight">
                {t('about.headline')}
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-lg text-muted-text leading-relaxed mb-10">
                {t('about.description')}
              </p>
            </ScrollReveal>

            {/* Mission & Vision */}
            <div className="space-y-6">
              <ScrollReveal delay={0.3}>
                <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Target className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">{t('about.mission.title')}</h3>
                    <p className="text-muted-text">{t('about.mission.text')}</p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.4}>
                <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Eye className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">{t('about.vision.title')}</h3>
                    <p className="text-muted-text">{t('about.vision.text')}</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Right visual */}
          <div className="relative">
            <ScrollReveal direction="scale" delay={0.2}>
              <div className="relative">
                {/* Main card */}
                <div className="relative bg-white rounded-3xl p-8 shadow-xl">
                  <div className="grid grid-cols-2 gap-4">
                    {values.map((value, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ y: -5, scale: 1.02 }}
                        className="p-5 rounded-2xl bg-light-bg hover:bg-accent/5 transition-colors cursor-default group"
                      >
                        <value.icon className="w-8 h-8 text-accent mb-3 group-hover:scale-110 transition-transform" />
                        <h4 className="font-semibold text-primary mb-1">{value.title}</h4>
                        <p className="text-sm text-muted-text">{value.text}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/10 rounded-full blur-2xl" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent-hover/10 rounded-full blur-2xl" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

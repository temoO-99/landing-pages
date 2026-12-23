'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import ScrollReveal from '../components/ScrollReveal';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState(0);
  const { t, dir } = useLanguage();

  const categories = t('portfolio.categories') as string[] || ['All', 'Websites', 'Applications', 'ERP', 'UI/UX'];

  const projects = [
    { key: '0', color: 'from-blue-600 to-indigo-700' },
    { key: '1', color: 'from-emerald-600 to-teal-700' },
    { key: '2', color: 'from-violet-600 to-purple-700' },
    { key: '3', color: 'from-orange-600 to-red-700' },
    { key: '4', color: 'from-cyan-600 to-blue-700' },
    { key: '5', color: 'from-pink-600 to-rose-700' },
  ];

  const filteredProjects = activeFilter === 0
    ? projects
    : projects.filter((p) => {
        const cat = t(`portfolio.projects.${p.key}.category`) as string;
        return cat === categories[activeFilter];
      });

  return (
    <section id="portfolio" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <ScrollReveal>
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">
              {t('portfolio.label')}
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mt-4 mb-6">
              {t('portfolio.headline')}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-muted-text">
              {t('portfolio.description')}
            </p>
          </ScrollReveal>
        </div>

        {/* Filters */}
        <ScrollReveal delay={0.3}>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat, i) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(i)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === i
                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                    : 'bg-light-bg text-muted-text hover:text-primary hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.key}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <div className="group relative overflow-hidden rounded-2xl bg-light-bg cursor-pointer">
                  {/* Image placeholder with gradient */}
                  <div className={`aspect-[4/3] bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/10" />

                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 1.1 }}
                        className="w-14 h-14 rounded-full bg-white flex items-center justify-center"
                      >
                        <ArrowUpRight className="w-6 h-6 text-primary" />
                      </motion.div>
                    </div>

                    {/* Floating badge */}
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium">
                      {t(`portfolio.projects.${project.key}.category`)}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-primary mb-2 group-hover:text-accent transition-colors">
                      {t(`portfolio.projects.${project.key}.title`)}
                    </h3>
                    <p className="text-sm text-muted-text">
                      {t(`portfolio.projects.${project.key}.description`)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

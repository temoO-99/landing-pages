'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import ScrollReveal from '../components/ScrollReveal';

const techs = {
  frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
  backend: ['ASP.NET Core', 'Node.js'],
  databases: ['SQL Server', 'PostgreSQL', 'MySQL'],
  erp: ['ERPNext', 'Frappe'],
};

const colors = {
  frontend: 'from-blue-500/10 to-blue-600/10 text-blue-600',
  backend: 'from-emerald-500/10 to-emerald-600/10 text-emerald-600',
  databases: 'from-violet-500/10 to-violet-600/10 text-violet-600',
  erp: 'from-orange-500/10 to-orange-600/10 text-orange-600',
};

export default function TechStack() {
  const { t } = useLanguage();

  const categories: Array<keyof typeof techs> = ['frontend', 'backend', 'databases', 'erp'];

  return (
    <section className="py-24 bg-light-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal>
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">
              {t('techStack.label')}
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mt-4 mb-6">
              {t('techStack.headline')}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-muted-text">
              {t('techStack.description')}
            </p>
          </ScrollReveal>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, catIndex) => (
            <ScrollReveal key={cat} delay={catIndex * 0.1} direction="up">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 h-full">
                <h3 className="text-lg font-semibold text-primary mb-6 capitalize">
                  {t(`techStack.${cat}`)}
                </h3>
                <div className="space-y-3">
                  {techs[cat].map((tech, i) => (
                    <motion.div
                      key={tech}
                      whileHover={{ x: 5 }}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r ${colors[cat]} cursor-default`}
                    >
                      <div className="w-2 h-2 rounded-full bg-current opacity-60" />
                      <span className="font-medium">{tech}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

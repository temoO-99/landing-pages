'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import ScrollReveal from '../components/ScrollReveal';

const logos = [
  'ASP.NET Core', 'React', 'Next.js', 'TypeScript', 'SQL Server',
  'PostgreSQL', 'ERPNext', 'Frappe', 'Node.js', 'Tailwind CSS', 'MySQL',
];

export default function TrustedBy() {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <ScrollReveal>
          <p className="text-center text-muted-text text-sm font-medium uppercase tracking-widest">
            {t('trustedBy.title')}
          </p>
        </ScrollReveal>
      </div>

      <div className="marquee-container">
        <motion.div
          className="flex gap-16 items-center"
          animate={{ x: [0, -1920] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 30,
              ease: 'linear',
            },
          }}
        >
          {[...logos, ...logos].map((logo, i) => (
            <div
              key={i}
              className="flex-shrink-0 px-8 py-4 grayscale hover:grayscale-0 transition-all duration-500 opacity-50 hover:opacity-100"
            >
              <span className="text-2xl font-bold text-primary/80 tracking-tight">
                {logo}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

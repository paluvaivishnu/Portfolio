import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  domainTag?: string;
  accent?: 'gold' | 'mint' | 'amber' | 'cyan';
}

const ACCENT_CLASSES: Record<NonNullable<SectionHeadingProps['accent']>, string> = {
  gold: 'text-[#d4b48a]',
  mint: 'text-[#7ec8b8]',
  amber: 'text-[#f0b86e]',
  cyan: 'text-[#8eb8c4]',
};

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  domainTag,
  accent = 'gold',
}) => {
  const accentText = ACCENT_CLASSES[accent];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Editorial Index Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.12] pb-3">
        <span className={`font-mono text-[11px] uppercase tracking-[0.24em] ${accentText}`}>
          {eyebrow}
        </span>
        {domainTag && (
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
            {domainTag}
          </span>
        )}
      </div>

      {/* Cinzel Editorial Heading */}
      <h2 className="mt-6 font-editorial text-3xl font-medium uppercase tracking-[0.06em] text-[#f2f0ea] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.16]">
        {title}
      </h2>

      {description && (
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#c8c5bc]/85 sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
};

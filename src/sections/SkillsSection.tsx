import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';
import { SectionHeading } from '../components/SectionHeading';
import { SpotlightCard } from '../components/SpotlightCard';

const MARQUEE_STACK = [
  'Python',
  'YOLOv11',
  'PyTorch',
  'OpenCV',
  'Google Gemini API',
  'FastAPI',
  'React',
  'TypeScript',
  'Node.js',
  'Express.js',
  'MongoDB',
  'PostgreSQL',
  'C++',
  'Java',
  'Tailwind CSS',
  'Vite',
];

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="atmosphere-charcoal cinematic-seam relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 // Technical Stack"
          domainTag="LANGUAGES · AI/ML · FULL-STACK · CORE CS"
          title="Technical Skills & Technologies"
          description="Languages, AI/ML frameworks, full-stack tooling, and core computer science foundations used across projects and internships."
          accent="gold"
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
              activeCategory === 'all'
                ? 'border-[#d4b48a] bg-[#d4b48a]/15 text-[#f4efe6]'
                : 'border-white/[0.12] bg-[#080c14]/80 text-slate-400 hover:text-slate-200'
            }`}
          >
            All Categories
          </button>
          {skillCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                activeCategory === category.id
                  ? 'border-[#8eb8c4] bg-[#8eb8c4]/15 text-[#eef3f7]'
                  : 'border-white/[0.12] bg-[#080c14]/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Categorized Skill Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.22 }}
              className={
                category.id === 'ai-ml' && activeCategory === 'all'
                  ? 'sm:col-span-2 lg:col-span-1'
                  : ''
              }
            >
              <SpotlightCard accent="gold" className="h-full p-6">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#d4b48a]">
                      0{idx + 1} //
                    </span>
                    <h3 className="mt-1 font-editorial text-base font-medium uppercase tracking-wide text-[#f2f0ea]">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">{category.subtitle}</p>
                  </div>
                  <span className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-300">
                    {category.items.length}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded border border-white/[0.1] bg-[#05080f]/85 px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-[#d4b48a]/50 hover:text-[#f4efe6]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Continuous Monochrome Stack Marquee */}
        <div className="mt-12 overflow-hidden rounded-xl border border-white/[0.08] bg-[#060910]/70 py-4">
          <div className="mb-2 flex items-center justify-between px-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
              Stack in motion &middot; Hover to pause
            </span>
          </div>
          <div className="marquee-track flex items-center gap-6 px-4">
            {[...MARQUEE_STACK, ...MARQUEE_STACK].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-4 whitespace-nowrap font-mono text-xs uppercase tracking-[0.18em] text-slate-300/80"
              >
                <span>{item}</span>
                <span className="h-1 w-1 rounded-full bg-[#d4b48a]/60" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/personal';
import { SectionHeading } from '../components/SectionHeading';
import { SpotlightCard } from '../components/SpotlightCard';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="atmosphere-charcoal cinematic-seam relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 // Profile"
          domainTag="SRM UNIVERSITY AP · AI & ML"
          title="About Me"
          description="Practical AI engineering, computer vision experimentation, and full-stack software development."
          accent="gold"
        />

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          {/* Editorial Main Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-[#d2cdc3]/90 sm:text-[1.05rem]">
              {personalInfo.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'text-lg font-medium text-[#f2f0ea]' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Hairline-Divided Factual Academic & Coding Strip */}
            <div className="mt-10 grid grid-cols-1 divide-y divide-white/[0.12] border-y border-white/[0.12] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="py-5 sm:pr-6">
                <p className="font-editorial text-3xl text-[#f2f0ea]">9.14</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#d4b48a]">
                  CGPA (Up to 4th Sem)
                </p>
              </div>
              <div className="py-5 sm:px-6">
                <p className="font-editorial text-3xl text-[#f2f0ea]">175+</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#d4b48a]">
                  LeetCode DSA Solved
                </p>
              </div>
              <div className="py-5 sm:pl-6">
                <p className="font-editorial text-3xl text-[#f2f0ea]">2028</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#d4b48a]">
                  Expected B.Tech Grad
                </p>
              </div>
            </div>

            <div className="mt-7">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 border-b border-[#d4b48a]/60 pb-1 font-mono text-xs uppercase tracking-[0.2em] text-[#f2f0ea] transition-colors hover:border-[#d4b48a] hover:text-[#d4b48a]"
              >
                <span>View The Work</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Complementary Editorial Focus Aside + Capabilities */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="rounded-xl border border-white/[0.12] bg-[#060911]/85 p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#d4b48a]">
                Focus
              </p>

              <dl className="mt-4 divide-y divide-white/[0.1]">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                    Building
                  </dt>
                  <dd className="text-right font-editorial text-sm tracking-wide text-[#f2f0ea]">
                    CV &middot; LLMs &middot; APIs
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                    University
                  </dt>
                  <dd className="text-right font-editorial text-sm tracking-wide text-[#f2f0ea]">
                    {personalInfo.university}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                    Track
                  </dt>
                  <dd className="text-right font-editorial text-sm tracking-wide text-[#f2f0ea]">
                    CSE (AI &amp; ML)
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                    Location
                  </dt>
                  <dd className="text-right font-editorial text-sm tracking-wide text-[#f2f0ea]">
                    {personalInfo.location}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
              {personalInfo.aboutHighlights.map((item) => (
                <SpotlightCard key={item.area} accent="gold" className="p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#d4b48a]">
                    {item.area}
                  </p>
                  <h3 className="mt-1 font-editorial text-sm font-medium tracking-wide text-[#f2f0ea]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#c8c5bc]/80">
                    {item.description}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Briefcase, Calendar, MapPin } from 'lucide-react';
import { experiences } from '../data/experience';
import { SectionHeading } from '../components/SectionHeading';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="atmosphere-amber cinematic-seam relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 // Experience & Internships"
          domainTag="AI/ML ENGINEERING · FULL-STACK"
          title="Experience"
          description="Applied engineering internships building computer vision pipelines, generative AI workflows, and full-stack web applications."
          accent="amber"
        />

        <div className="mt-6 flex items-center justify-between border-b border-white/[0.08] pb-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
            Drag a card &mdash; the thread stretches
          </span>
          <span className="font-mono text-[11px] text-[#f0b86e]">
            0{experiences.length} Positions
          </span>
        </div>

        {/* Hanging Thread Cards Grid */}
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          {experiences.map((exp, idx) => (
            <div key={exp.id} className="flex flex-col items-center">
              {/* Glowing Pin & Vertical Gradient Thread */}
              <div className="flex flex-col items-center" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#f0b86e] shadow-[0_0_12px_rgba(240,184,110,0.85)]" />
                <span className="h-10 w-[2px] bg-gradient-to-b from-[#f0b86e] via-[#7de2ff]/70 to-[#f0b86e]/35" />
              </div>

              {/* Spring-Draggable Hanging Card */}
              <motion.article
                drag
                dragSnapToOrigin
                dragElastic={0.18}
                dragTransition={{ bounceStiffness: 260, bounceDamping: 18 }}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileDrag={{ scale: 1.015, cursor: 'grabbing' }}
                className={`editorial-glass w-full cursor-grab rounded-2xl border p-6 shadow-2xl transition-colors sm:p-8 ${
                  exp.isPrimary
                    ? 'border-[#f0b86e]/40 shadow-[0_0_40px_-18px_rgba(240,184,110,0.35)]'
                    : 'border-white/[0.14] hover:border-[#f0b86e]/35'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#f0b86e]">0{idx + 1}</span>
                  <div className="flex flex-wrap items-center gap-2">
                    {exp.isPrimary && (
                      <span className="rounded-full border border-[#f0b86e]/45 bg-[#f0b86e]/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f0b86e]">
                        Primary AI/ML Internship
                      </span>
                    )}
                    {exp.program && (
                      <span className="rounded-full border border-[#7de2ff]/35 bg-[#7de2ff]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#7de2ff]">
                        {exp.program}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#7de2ff]">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{exp.duration}</span>
                </div>

                <h3 className="mt-2 font-editorial text-xl font-medium uppercase tracking-[0.04em] text-[#f4efe6] sm:text-2xl">
                  {exp.position}
                </h3>

                <p className="mt-1.5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#f0b86e]">
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{exp.organization}</span>
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-3 border-b border-white/[0.08] pb-4 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{exp.workType}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-300">
                    <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Certificate ID: {exp.certificateId}</span>
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {exp.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#e6dfd3]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f0b86e]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/[0.1] bg-[#05070c]/85 px-2.5 py-1 font-mono text-[10px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

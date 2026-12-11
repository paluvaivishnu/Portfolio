import React from 'react';
import { motion } from 'framer-motion';
import { Beaker, Compass, Cpu, Lightbulb } from 'lucide-react';
import { aiFrontiers, productThinkingTopics } from '../data/experiments';
import { SectionHeading } from '../components/SectionHeading';
import { SpotlightCard } from '../components/SpotlightCard';
import { HeroPipelineVisual } from '../components/HeroPipelineVisual';

export const AIFrontiersSection: React.FC = () => {
  return (
    <section
      id="ai-frontiers"
      className="atmosphere-charcoal cinematic-seam relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 // LLM & AI Experimentation"
          domainTag="GEMINI API · EVALUATION · PROTOTYPING"
          title="Exploring the Frontiers of AI"
          description="An evolving collection of practical AI explorations—spanning Google Gemini API integrations, prompt engineering, model output evaluation, computer vision pipelines, and open-source model experimentation."
          accent="gold"
        />

        {/* Editorial Numbered Exploration List + Interactive System Map */}
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          <div className="divide-y divide-white/[0.1] border-y border-white/[0.1] lg:col-span-7">
            {aiFrontiers.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="py-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#d4b48a]">0{idx + 1}</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8eb8c4]">
                      <Beaker className="h-3 w-3" aria-hidden="true" />
                      <span>{item.focusArea}</span>
                    </span>
                  </div>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-emerald-300">
                    {item.status}
                  </span>
                </div>

                <h3 className="mt-2 font-editorial text-lg font-medium uppercase tracking-[0.04em] text-[#f2f0ea]">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-sm leading-relaxed text-[#c8c5bc]/85">
                  {item.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded border border-white/[0.1] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <HeroPipelineVisual />
          </motion.div>
        </div>

        {/* AI Product Thinking Subsection */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4 }}
          className="mt-14"
        >
          <SpotlightCard accent="gold" className="border-dashed border-[#d4b48a]/35 p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.1] pb-5">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#d4b48a]">
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                  <span>AI Product Thinking</span>
                </div>
                <h3 className="mt-2 font-editorial text-xl uppercase tracking-[0.05em] text-[#f2f0ea]">
                  Future Experimentation &amp; Evaluation Notebook
                </h3>
                <p className="mt-1.5 max-w-3xl text-sm text-[#c8c5bc]/80">
                  Upcoming research tracks focused on evaluating AI-generated content quality,
                  cost-latency tradeoffs, and media-to-short-form workflows. These are planned
                  explorations rather than completed projects.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4b48a]/35 bg-[#d4b48a]/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#d4b48a]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Editable Lab Roadmap</span>
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {productThinkingTopics.map((topic) => (
                <div
                  key={topic.id}
                  className="rounded-xl border border-white/[0.08] bg-[#05080f]/80 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-editorial text-sm font-medium uppercase tracking-wide text-[#f2f0ea]">
                      {topic.title}
                    </h4>
                    <span className="shrink-0 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-slate-300">
                      {topic.status}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{topic.hypothesis}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    <Cpu className="h-3 w-3 text-[#8eb8c4]" aria-hidden="true" />
                    {topic.evaluationCriteria.map((criterion) => (
                      <span
                        key={criterion}
                        className="rounded bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {criterion}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
};

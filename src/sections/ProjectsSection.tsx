import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, Maximize2, PlayCircle, Users } from 'lucide-react';
import {
  collaborativeProjects,
  individualProjects,
  type ProjectItem,
} from '../data/projects';
import { SectionHeading } from '../components/SectionHeading';
import { SpotlightCard } from '../components/SpotlightCard';
import { ProjectVisual } from '../components/ProjectVisual';
import { ProjectModal } from '../components/ProjectModal';
import { GitHubIcon } from '../components/SocialIcons';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const flagshipProjects = individualProjects.slice(0, 2);
  const secondaryIndividualProjects = individualProjects.slice(2);

  return (
    <section id="projects" className="atmosphere-emerald cinematic-seam relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 // Selected Individual Work"
          domainTag="COMPUTER VISION · GENAI · FULL-STACK"
          title="Featured Projects"
          description="Practical AI engineering systems combining custom computer vision pipelines, generative LLM integrations, and full-stack software architecture."
          accent="mint"
        />

        {/* Flagship Spotlight Cards (Projects 1 & 2) */}
        <div className="mt-12 space-y-8">
          {flagshipProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="transition-transform duration-300 hover:-translate-y-1"
            >
              <SpotlightCard
                as="article"
                accent="mint"
                className="border-[#7ec8b8]/20 p-6 sm:p-8 hover:border-[#7ec8b8]/45"
              >
                <div className="grid items-start gap-8 lg:grid-cols-12">
                  {/* Details Column */}
                  <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7ec8b8]">
                        0{idx + 1} &middot; Individual Project
                      </span>
                      <span className="h-3 w-px bg-white/15" aria-hidden="true" />
                      <span className="font-mono text-[11px] text-slate-300/85">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-3 font-editorial text-2xl font-medium uppercase tracking-[0.04em] text-[#eef5f2] sm:text-3xl">
                      {project.name}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-[#a8b8b2]">
                      {project.description}
                    </p>

                    {/* Problem & Approach */}
                    <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                      <div className="rounded-xl border border-white/[0.08] bg-[#040a0c]/85 p-3.5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7ec8b8]">
                          Problem Solved
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                          {project.problemSolved}
                        </p>
                      </div>
                      <div className="rounded-xl border border-white/[0.08] bg-[#040a0c]/85 p-3.5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7ec8b8]">
                          Technical Approach
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                          {project.technicalApproach}
                        </p>
                      </div>
                    </div>

                    {/* Implementation Highlights */}
                    <ul className="mt-5 space-y-2">
                      {project.implementationDetails.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2.5 text-sm text-[#dce8e4]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#7ec8b8]"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[#7ec8b8]/20 bg-[#040a0c]/75 px-2.5 py-1 font-mono text-[11px] text-[#cfe3dd]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#7ec8b8]/40 bg-[#7ec8b8]/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#eef5f2] transition-colors hover:bg-[#7ec8b8]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
                        >
                          <GitHubIcon className="h-4 w-4" />
                          <span>GitHub Repository</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}

                      {project.demoVideoUrl && (
                        <a
                          href={project.demoVideoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#d4b48a]/40 bg-[#d4b48a]/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#f4efe6] transition-colors hover:bg-[#d4b48a]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
                        >
                          <PlayCircle className="h-4 w-4 text-[#d4b48a]" aria-hidden="true" />
                          <span>Watch Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-slate-200 transition-colors hover:border-[#7ec8b8]/45 hover:text-[#7ec8b8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Technical Deep Dive</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#7ec8b8]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Interactive Visual Column */}
                  <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <ProjectVisual type={project.visualType} caption={project.visualCaption} />
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Additional Individual Projects (Projects 3 & 4) */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {secondaryIndividualProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="flex transition-transform duration-300 hover:-translate-y-1"
            >
              <SpotlightCard
                as="article"
                accent="mint"
                className="flex w-full flex-col justify-between border-[#7ec8b8]/15 p-6 hover:border-[#7ec8b8]/45"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7ec8b8]">
                      0{idx + 3} &middot; Individual Project
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">{project.category}</span>
                  </div>

                  <h3 className="mt-3 font-editorial text-xl font-medium uppercase tracking-[0.04em] text-[#eef5f2]">
                    {project.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#a8b8b2]">
                    {project.description}
                  </p>

                  <div className="mt-4">
                    <ProjectVisual type={project.visualType} caption={project.visualCaption} />
                  </div>

                  <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#040a0c]/85 p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7ec8b8]">
                      Problem &amp; Approach
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {project.technicalApproach}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-1.5">
                    {project.implementationDetails.map((detail) => (
                      <li key={detail} className="flex items-start gap-2 text-xs text-[#dce8e4]">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7ec8b8]"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-white/[0.08] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#7ec8b8]/20 bg-[#040a0c]/75 px-2 py-0.5 font-mono text-[10px] text-[#cfe3dd]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-200 transition-colors hover:border-[#7ec8b8]/45 hover:text-[#7ec8b8] cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Inspect Details</span>
                      </button>

                      {project.demoVideoUrl && (
                        <a
                          href={project.demoVideoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#d4b48a]/40 bg-[#d4b48a]/10 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f4efe6] transition-colors hover:bg-[#d4b48a]/20"
                        >
                          <PlayCircle className="h-3.5 w-3.5 text-[#d4b48a]" aria-hidden="true" />
                          <span>Watch Demo</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#7ec8b8]/80" aria-hidden="true" />
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Collaborative Group Projects Subsection */}
        <div className="mt-16 border-t border-white/[0.1] pt-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[#f0b86e]">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Collaborative Group Projects</span>
              </span>
              <h3 className="mt-1.5 font-editorial text-xl uppercase tracking-[0.06em] text-[#f2f0ea]">
                Team-Engineered Platform
              </h3>
            </div>
            <p className="font-mono text-[11px] text-slate-400">
              Clearly distinguished from individual AI engineering projects above.
            </p>
          </div>

          <div className="mt-6 space-y-5">
            {collaborativeProjects.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.38 }}
              >
                <SpotlightCard as="article" accent="amber" className="p-5 sm:p-6">
                  <div className="grid items-start gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-full border border-[#f0b86e]/45 bg-[#f0b86e]/15 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f0b86e]">
                          {project.badgeText ?? 'COLLABORATIVE GROUP PROJECT'}
                        </span>
                        <span className="font-mono text-[11px] text-slate-400">
                          Real-Time Systems &amp; AI Integration
                        </span>
                      </div>

                      <h4 className="mt-3 font-editorial text-xl font-medium uppercase tracking-[0.04em] text-[#f4efe6]">
                        {project.name}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {project.description}
                      </p>

                      <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                        {project.implementationDetails.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2 text-xs text-slate-300"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f0b86e]"
                              aria-hidden="true"
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-white/[0.1] bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-[#f0b86e]/40 bg-[#f0b86e]/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f4efe6] transition-colors hover:bg-[#f0b86e]/20"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            <span>GitHub Repository</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-transparent px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300 transition-colors hover:text-white cursor-pointer"
                        >
                          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View Details</span>
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-5">
                      <ProjectVisual type={project.visualType} caption={project.visualCaption} />
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

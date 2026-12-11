import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Code2, GraduationCap } from 'lucide-react';
import { educationList, leetcodeStats } from '../data/education';
import { personalInfo } from '../data/personal';
import { SectionHeading } from '../components/SectionHeading';
import { SpotlightCard } from '../components/SpotlightCard';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from '../components/SocialIcons';

export const EducationAndCodingSection: React.FC = () => {
  const github = personalInfo.socialLinks.find((s) => s.id === 'github');
  const linkedin = personalInfo.socialLinks.find((s) => s.id === 'linkedin');

  const totalParsed = leetcodeStats.easy + leetcodeStats.medium + leetcodeStats.hard;
  const easyPct = Math.round((leetcodeStats.easy / totalParsed) * 100);
  const mediumPct = Math.round((leetcodeStats.medium / totalParsed) * 100);
  const hardPct = 100 - easyPct - mediumPct;

  return (
    <section id="education" className="atmosphere-charcoal cinematic-seam relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Education Subsection */}
        <SectionHeading
          eyebrow="06 // Academic Foundation"
          domainTag="COMPUTER SCIENCE · AI & ML"
          title="Education"
          description="Undergraduate training in Computer Science & Engineering with Artificial Intelligence and Machine Learning specialization."
          accent="gold"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {educationList.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
            >
              <SpotlightCard accent="gold" className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#d4b48a]/35 bg-[#d4b48a]/10 text-[#d4b48a]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-white/[0.12] bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300">
                      {edu.duration}
                    </span>
                  </div>

                  <h3 className="mt-4 font-editorial text-xl font-medium uppercase tracking-wide text-[#f2f0ea]">
                    {edu.institution}
                  </h3>
                  <p className="mt-1.5 text-base font-medium text-slate-200">{edu.degree}</p>
                  {edu.branch && (
                    <p className="mt-1 text-sm text-slate-400">
                      {edu.branch}
                      {edu.specialization ? ` — Specialization: ${edu.specialization}` : ''}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                    {edu.metricLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4b48a]/35 bg-[#d4b48a]/15 px-3.5 py-1 font-mono text-xs font-semibold text-[#f4efe6]">
                    <Award className="h-3.5 w-3.5 text-[#d4b48a]" aria-hidden="true" />
                    <span>{edu.metricValue}</span>
                  </span>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Coding & Problem Solving Subsection */}
        <div className="mt-20 border-t border-white/[0.1] pt-16">
          <SectionHeading
            eyebrow="07 // Algorithmic Practice & Profiles"
            domainTag="C++ · DSA · REPOSITORIES"
            title="Coding & Problem Solving"
            description="Factual problem-solving breakdown and direct engineering profiles."
            accent="cyan"
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* LeetCode Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-7"
            >
              <SpotlightCard accent="gold" className="h-full p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#f0b86e]/35 bg-[#f0b86e]/10 text-[#f0b86e]">
                      <LeetCodeIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-editorial text-lg font-medium uppercase tracking-wide text-[#f2f0ea]">
                        LeetCode Profile
                      </h3>
                      <p className="font-mono text-[11px] text-slate-400">
                        Primary Language: {leetcodeStats.language}
                      </p>
                    </div>
                  </div>

                  <a
                    href={leetcodeStats.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#f0b86e]/40 bg-[#f0b86e]/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f0b86e] transition-colors hover:bg-[#f0b86e]/20"
                  >
                    <span>Open LeetCode</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-5 flex items-baseline gap-2">
                  <Code2 className="h-4 w-4 text-[#8eb8c4]" aria-hidden="true" />
                  <p className="text-base font-semibold text-[#f2f0ea]">
                    {leetcodeStats.totalLabel}
                  </p>
                </div>

                <div
                  className="mt-4 flex h-2.5 w-full overflow-hidden rounded-full bg-slate-800/90"
                  aria-label="Difficulty distribution bar"
                >
                  <div
                    style={{ width: `${easyPct}%` }}
                    className="bg-emerald-400"
                    title={`Easy: ${leetcodeStats.easy}`}
                  />
                  <div
                    style={{ width: `${mediumPct}%` }}
                    className="bg-amber-400"
                    title={`Medium: ${leetcodeStats.medium}`}
                  />
                  <div
                    style={{ width: `${hardPct}%` }}
                    className="bg-rose-400"
                    title={`Hard: ${leetcodeStats.hard}`}
                  />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-3">
                    <p className="font-mono text-[11px] text-emerald-300">Easy</p>
                    <p className="mt-1 font-editorial text-2xl font-bold text-[#f2f0ea]">
                      {leetcodeStats.easy}
                    </p>
                  </div>
                  <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 p-3">
                    <p className="font-mono text-[11px] text-amber-300">Medium</p>
                    <p className="mt-1 font-editorial text-2xl font-bold text-[#f2f0ea]">
                      {leetcodeStats.medium}
                    </p>
                  </div>
                  <div className="rounded-xl border border-rose-400/25 bg-rose-500/10 p-3">
                    <p className="font-mono text-[11px] text-rose-300">Hard</p>
                    <p className="mt-1 font-editorial text-2xl font-bold text-[#f2f0ea]">
                      {leetcodeStats.hard}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>

            {/* GitHub & LinkedIn Profile Cards */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              {github && (
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block flex-1"
                >
                  <SpotlightCard accent="mint" className="flex h-full flex-col justify-between p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.06] text-[#eef3f7]">
                          <GitHubIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-editorial text-base font-medium uppercase tracking-wide text-[#f2f0ea]">
                            GitHub
                          </h3>
                          <p className="font-mono text-xs text-slate-400">{github.handle}</p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7ec8b8]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-4 text-sm text-slate-300">
                      Source code repositories for Archery Board AI, BrandForge AI, and BidSphere.
                    </p>
                  </SpotlightCard>
                </a>
              )}

              {linkedin && (
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block flex-1"
                >
                  <SpotlightCard accent="gold" className="flex h-full flex-col justify-between p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8eb8c4]/30 bg-[#8eb8c4]/10 text-[#8eb8c4]">
                          <LinkedInIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-editorial text-base font-medium uppercase tracking-wide text-[#f2f0ea]">
                            LinkedIn
                          </h3>
                          <p className="font-mono text-xs text-slate-400">{linkedin.handle}</p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d4b48a]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-4 text-sm text-slate-300">
                      Connect with {personalInfo.displayName} for AI/ML and software engineering internships.
                    </p>
                  </SpotlightCard>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

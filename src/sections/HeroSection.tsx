import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, ExternalLink, Mail } from 'lucide-react';
import { personalInfo } from '../data/personal';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from '../components/SocialIcons';

export const HeroSection: React.FC = () => {
  const github = personalInfo.socialLinks.find((s) => s.id === 'github');
  const linkedin = personalInfo.socialLinks.find((s) => s.id === 'linkedin');
  const leetcode = personalInfo.socialLinks.find((s) => s.id === 'leetcode');

  return (
    <section
      id="home"
      className="atmosphere-hero relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-6 sm:pt-28"
    >
      <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          {/* Availability Indicator */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#8eb8c4]/30 bg-[#0a1018]/80 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8eb8c4] backdrop-blur-md">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{personalInfo.availabilityLabel}</span>
          </div>

          {/* Monospace Role Eyebrow */}
          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.26em] text-[#d4b48a] sm:text-xs">
            {personalInfo.headline}
          </p>

          {/* Centered Horizontal Hairline Glow */}
          <div
            aria-hidden="true"
            className="mt-4 h-px w-48 bg-gradient-to-r from-transparent via-[#d4b48a]/70 to-transparent"
          />

          {/* Main Heading (Monumental Centered Cinzel Editorial Display) */}
          <h1 className="mt-6 font-editorial text-4xl font-medium uppercase tracking-[0.1em] text-[#eef3f7] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.1]">
            Hi, I&apos;m{' '}
            <span className="block sm:mt-1 bg-gradient-to-r from-[#eef3f7] via-[#d4b48a] to-[#8eb8c4] bg-clip-text text-transparent">
              {personalInfo.displayName}.
            </span>
          </h1>

          {/* Concise Stack Line */}
          <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.24em] text-[#8eb8c4]/90 sm:text-xs">
            PYTHON &middot; YOLOV11 &middot; GEMINI API &middot; FASTAPI &middot; REACT &middot; TYPESCRIPT
          </p>

          {/* Primary & Secondary Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 rounded-sm bg-[#b8cfd8] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#05080f] shadow-[0_0_28px_-6px_rgba(142,184,196,0.65)] transition-all duration-200 hover:bg-[#d2e4eb] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
            >
              <span>View My Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={personalInfo.resumePath}
              download={personalInfo.resumeDownloadName}
              className="inline-flex items-center gap-2 rounded-sm border border-[#d4b48a]/45 bg-[#0a1018]/80 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#f4efe6] transition-all duration-200 hover:border-[#d4b48a] hover:bg-[#d4b48a]/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
            >
              <Download className="h-4 w-4 text-[#d4b48a]" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm border border-white/[0.15] bg-transparent px-4 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-slate-300 transition-colors hover:border-white/35 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
              title="Open Resume PDF in new tab"
            >
              <span>View PDF</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Social & Contact Row */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
            {github && (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#0a1018]/75 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-200 transition-colors hover:border-[#8eb8c4]/55 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-[#eef3f7]" />
                <span>GitHub</span>
              </a>
            )}

            {linkedin && (
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#0a1018]/75 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-200 transition-colors hover:border-[#8eb8c4]/55 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-[#8eb8c4]" />
                <span>LinkedIn</span>
              </a>
            )}

            {leetcode && (
              <a
                href={leetcode.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#0a1018]/75 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-200 transition-colors hover:border-[#d4b48a]/55 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
              >
                <LeetCodeIcon className="h-3.5 w-3.5 text-[#d4b48a]" />
                <span>LeetCode</span>
              </a>
            )}

            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#0a1018]/75 px-4 py-2 font-mono text-[11px] text-slate-200 transition-colors hover:border-[#d4b48a]/55 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
            >
              <Mail className="h-3.5 w-3.5 text-[#d4b48a]" aria-hidden="true" />
              <span>{personalInfo.email}</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Tick Cue */}
      <div className="mt-4 flex flex-col items-center justify-center gap-1.5 text-center">
        <span
          className="h-6 w-px bg-gradient-to-b from-transparent via-[#d4b48a]/75 to-transparent"
          aria-hidden="true"
        />
        <a
          href="#about"
          className="font-mono text-[10px] uppercase tracking-[0.32em] text-slate-400 transition-colors hover:text-[#d4b48a]"
        >
          Scroll
        </a>
      </div>
    </section>
  );
};

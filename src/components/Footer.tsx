import React from 'react';
import { Mail } from 'lucide-react';
import { personalInfo } from '../data/personal';
import { NAV_ITEMS } from '../data/navigation';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const github = personalInfo.socialLinks.find((s) => s.id === 'github');
  const linkedin = personalInfo.socialLinks.find((s) => s.id === 'linkedin');
  const leetcode = personalInfo.socialLinks.find((s) => s.id === 'leetcode');

  return (
    <footer className="atmosphere-crimson cinematic-seam relative py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#f0b86e]/40 bg-[#f0b86e]/10 font-mono text-xs font-bold text-[#f0b86e]">
                {personalInfo.initials}
              </span>
              <span className="font-editorial text-base uppercase tracking-[0.12em] text-[#f4efe6]">
                {personalInfo.fullName}
              </span>
            </div>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-slate-300/80">
              Designed and developed with curiosity, creativity, and a passion for intelligent
              technology.
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 transition-colors hover:text-[#f0b86e]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {github && (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-slate-300 transition-colors hover:border-[#f0b86e]/50 hover:text-[#f0b86e]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
            )}
            {linkedin && (
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-slate-300 transition-colors hover:border-[#f0b86e]/50 hover:text-[#f0b86e]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            )}
            {leetcode && (
              <a
                href={leetcode.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-slate-300 transition-colors hover:border-[#f0b86e]/50 hover:text-[#f0b86e]"
              >
                <LeetCodeIcon className="h-4 w-4" />
              </a>
            )}
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-slate-300 transition-colors hover:border-[#f0b86e]/50 hover:text-[#f0b86e]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-6 text-xs text-slate-400">
          <p className="font-mono text-[11px]">
            &copy; {CURRENT_YEAR} {personalInfo.fullName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7ec8d4]/85">
            {personalInfo.university} &middot; {personalInfo.location}
          </p>
        </div>
      </div>
    </footer>
  );
};

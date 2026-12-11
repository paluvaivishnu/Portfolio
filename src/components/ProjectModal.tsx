import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, PlayCircle, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { GitHubIcon } from './SocialIcons';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0b101d] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {project.badgeText && (
                    <span className="rounded-md border border-amber-400/35 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                      {project.badgeText}
                    </span>
                  )}
                  <span className="font-mono text-xs text-cyan-300">{project.category}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl font-bold text-slate-50"
                >
                  {project.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-colors hover:bg-white/[0.1] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <ProjectVisual type={project.visualType} caption={project.visualCaption} />

              <p className="text-base leading-relaxed text-slate-200">{project.description}</p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.07] bg-[#070b14] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-violet-300">
                    Problem Being Solved
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {project.problemSolved}
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-[#070b14] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                    Technical Approach
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {project.technicalApproach}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Key Implementation Details
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.implementationDetails.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Technologies Used
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.09] bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {(project.githubUrl || project.demoVideoUrl || project.liveDemoUrl) && (
                <div className="flex flex-wrap gap-3 border-t border-white/[0.08] pt-5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/[0.14] bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-cyan-400/50 hover:bg-white/[0.1]"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>View Repository on GitHub</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.demoVideoUrl && (
                    <a
                      href={project.demoVideoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[#d4b48a]/40 bg-[#d4b48a]/15 px-4 py-2.5 text-sm font-medium text-[#f4efe6] transition-colors hover:bg-[#d4b48a]/25"
                    >
                      <PlayCircle className="h-4 w-4 text-[#d4b48a]" aria-hidden="true" />
                      <span>Watch Demo Video</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2.5 text-sm font-medium text-white"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

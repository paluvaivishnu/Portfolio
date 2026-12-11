import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, FileText, Menu, X } from 'lucide-react';
import { personalInfo } from '../data/personal';
import { NAV_ITEMS } from '../data/navigation';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
        <a
          href="#main-content"
          className="pointer-events-auto sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#d4b48a] focus:px-4 focus:py-2 focus:text-xs focus:font-mono focus:font-bold focus:text-[#05080f]"
        >
          Skip to main content
        </a>

        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex max-w-7xl items-center justify-between gap-3"
        >
          {/* Left Floating Gold-Bordered Brand Pill */}
          <a
            href="#home"
            className="pointer-events-auto group inline-flex items-center gap-2.5 rounded-full border border-[#d4b48a]/35 bg-[#080c12]/70 px-4 py-2 backdrop-blur-xl transition-transform duration-200 hover:scale-[1.03] hover:border-[#d4b48a]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
          >
            <span className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#d4b48a]">
              {personalInfo.initials}
            </span>
            <span className="h-3 w-px bg-white/15 hidden sm:inline-block" aria-hidden="true" />
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-[#eef3f7] sm:inline-block">
              {personalInfo.displayName}
            </span>
          </a>

          {/* Center Floating Pill Nav Dock (Desktop) */}
          <div className="pointer-events-auto hidden items-center gap-0.5 rounded-full border border-white/[0.1] bg-[#080c12]/70 p-1 backdrop-blur-xl xl:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] ${
                    isActive ? 'text-[#05080f] font-bold' : 'text-slate-300/85 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill-active"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#eef3f7]"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right Action Pill Cluster */}
          <div className="pointer-events-auto flex items-center gap-2">
            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/[0.16] bg-[#080c12]/70 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#eef3f7] backdrop-blur-xl transition-all duration-200 hover:border-[#d4b48a]/65 hover:text-[#d4b48a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
            >
              <FileText className="h-3.5 w-3.5 text-[#d4b48a]" aria-hidden="true" />
              <span>Resume</span>
            </a>

            {/* Bubble Menu Toggle (Mobile + Quick Overlay) */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="bubble-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-xl transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] ${
                menuOpen
                  ? 'border-white bg-white text-[#05080f]'
                  : 'border-white/[0.16] bg-[#080c12]/75 text-[#eef3f7] hover:border-[#d4b48a]/60'
              }`}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Bubble Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="bubble-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 flex items-center justify-center bg-[#06080d]/60 px-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[540px] rounded-3xl border border-white/[0.12] bg-[#080c14]/85 p-6 shadow-2xl backdrop-blur-2xl sm:p-8"
            >
              <div className="text-center">
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#d4b48a]">
                  Portfolio Index
                </p>
                <p className="mt-2 font-editorial text-xl tracking-[0.14em] text-[#f2f0ea]">
                  {personalInfo.fullName}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-center rounded-full px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] transition-transform duration-150 hover:scale-[1.03] ${
                        isActive
                          ? 'bg-[#a78bfa] font-bold text-[#05080f] shadow-lg shadow-violet-500/25'
                          : 'bg-[#f4f2ec] font-medium text-[#080c12] hover:bg-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3 border-t border-white/10 pt-5">
                <a
                  href={personalInfo.resumePath}
                  download={personalInfo.resumeDownloadName}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#d4b48a] px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#05080f] transition-transform hover:scale-[1.02]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
                <a
                  href={personalInfo.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#f2f0ea]"
                >
                  <span>Open PDF</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Eye, Layers, Sparkles } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

interface SystemTrack {
  id: 'vision' | 'llm' | 'fullstack';
  label: string;
  shortTag: string;
  icon: React.ReactNode;
  inputNode: string;
  modelNode: string;
  outputNode: string;
  stackTags: string[];
  caption: string;
}

const SYSTEM_TRACKS: SystemTrack[] = [
  {
    id: 'vision',
    label: 'Computer Vision',
    shortTag: 'CV PIPELINE',
    icon: <Eye className="h-3.5 w-3.5" aria-hidden="true" />,
    inputNode: 'Camera Frame / Target Capture',
    modelNode: 'YOLOv11 + OpenCV Calibration',
    outputNode: 'FastAPI / ONNX Runtime Output',
    stackTags: ['Python', 'YOLOv11', 'PyTorch', 'OpenCV', 'ONNX Runtime'],
    caption: 'Applied in Archery Board AI & Smart City Waste Segregation.',
  },
  {
    id: 'llm',
    label: 'LLM & GenAI',
    shortTag: 'LLM WORKFLOW',
    icon: <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />,
    inputNode: 'Brand Brief & Prompt Context',
    modelNode: 'Google Gemini API Orchestration',
    outputNode: 'Structured Copy + Konva Canvas',
    stackTags: ['Google Gemini API', 'Prompt Design', 'Express.js', 'Konva.js'],
    caption: 'Applied in BrandForge AI & BidSphere AI Assistant.',
  },
  {
    id: 'fullstack',
    label: 'Full-Stack APIs',
    shortTag: 'SYSTEMS',
    icon: <Layers className="h-3.5 w-3.5" aria-hidden="true" />,
    inputNode: 'React + TypeScript Client',
    modelNode: 'FastAPI / Node + Express REST',
    outputNode: 'MongoDB / PostgreSQL + Auth',
    stackTags: ['React', 'TypeScript', 'FastAPI', 'Node.js', 'MongoDB'],
    caption: 'Connecting AI models with reliable, user-ready interfaces.',
  },
];

export const HeroPipelineVisual: React.FC = () => {
  const [activeId, setActiveId] = useState<SystemTrack['id']>('vision');
  const active = SYSTEM_TRACKS.find((t) => t.id === activeId) ?? SYSTEM_TRACKS[0];

  return (
    <SpotlightCard accent="gold" className="p-5 sm:p-6">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.1] pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#d4b48a]/40 bg-[#d4b48a]/10 text-[#d4b48a]">
            <Cpu className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
              System Telemetry
            </p>
            <p className="font-editorial text-sm tracking-[0.06em] text-[#eef3f7]">
              AI Engineering Architecture
            </p>
          </div>
        </div>
        <span className="rounded border border-[#8eb8c4]/35 bg-[#8eb8c4]/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#8eb8c4]">
          {active.shortTag}
        </span>
      </div>

      {/* Mode Selector */}
      <div
        role="tablist"
        aria-label="Engineering focus tracks"
        className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-white/[0.08] bg-[#04070e]/90 p-1"
      >
        {SYSTEM_TRACKS.map((track) => {
          const selected = track.id === activeId;
          return (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(track.id)}
              className={`flex items-center justify-center gap-1 rounded-lg px-1.5 py-2 font-mono text-[9.5px] uppercase tracking-[0.04em] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] ${
                selected
                  ? 'border border-[#d4b48a]/40 bg-[#d4b48a]/15 text-[#f4efe6]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {track.icon}
              <span className="whitespace-nowrap">{track.label}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Pipeline Diagram */}
      <div className="relative mt-4 rounded-xl border border-white/[0.08] bg-[#050811]/95 p-3.5">
        <svg
          viewBox="0 0 420 190"
          className="h-auto w-full"
          role="img"
          aria-label={`Diagram illustrating ${active.label} workflow from ${active.inputNode} through ${active.modelNode} to ${active.outputNode}`}
        >
          <defs>
            <linearGradient id="pipeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d4b48a" />
              <stop offset="50%" stopColor="#8eb8c4" />
              <stop offset="100%" stopColor="#00e5ff" />
            </linearGradient>
          </defs>

          <g stroke="rgba(148,163,184,0.08)" strokeWidth="1">
            <line x1="20" y1="35" x2="400" y2="35" />
            <line x1="20" y1="95" x2="400" y2="95" />
            <line x1="20" y1="155" x2="400" y2="155" />
            <line x1="85" y1="15" x2="85" y2="175" />
            <line x1="210" y1="15" x2="210" y2="175" />
            <line x1="335" y1="15" x2="335" y2="175" />
          </g>

          <path
            d="M 126 95 C 150 95, 145 55, 170 55"
            fill="none"
            stroke="url(#pipeGrad)"
            strokeWidth="1.6"
            strokeOpacity="0.6"
          />
          <path
            d="M 126 95 L 170 95"
            fill="none"
            stroke="url(#pipeGrad)"
            strokeWidth="2"
            strokeOpacity="0.85"
          />
          <path
            d="M 126 95 C 150 95, 145 135, 170 135"
            fill="none"
            stroke="url(#pipeGrad)"
            strokeWidth="1.6"
            strokeOpacity="0.6"
          />

          <path
            d="M 250 55 C 275 55, 270 95, 294 95"
            fill="none"
            stroke="url(#pipeGrad)"
            strokeWidth="1.6"
            strokeOpacity="0.6"
          />
          <path
            d="M 250 95 L 294 95"
            fill="none"
            stroke="url(#pipeGrad)"
            strokeWidth="2"
            strokeOpacity="0.85"
          />
          <path
            d="M 250 135 C 275 135, 270 95, 294 95"
            fill="none"
            stroke="url(#pipeGrad)"
            strokeWidth="1.6"
            strokeOpacity="0.6"
          />

          <motion.circle
            r="3"
            fill="#00e5ff"
            initial={{ cx: 126, cy: 95, opacity: 0.9 }}
            animate={{ cx: [126, 210, 294], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Stage 1: Input */}
          <g transform="translate(14, 63)">
            <rect
              width="112"
              height="64"
              rx="10"
              fill="#090e1a"
              stroke="#d4b48a"
              strokeOpacity="0.5"
              strokeWidth="1.1"
            />
            <text x="10" y="22" fill="#d4b48a" fontSize="8.5" fontFamily="Space Mono, monospace">
              01 INPUT
            </text>
            <text x="10" y="40" fill="#eef3f7" fontSize="9.5" fontWeight="600">
              {active.inputNode.split(' ').slice(0, 2).join(' ')}
            </text>
            <text x="10" y="54" fill="#94a3b8" fontSize="8.5">
              {active.inputNode.split(' ').slice(2).join(' ')}
            </text>
          </g>

          {/* Stage 2: Core Engine */}
          <g transform="translate(170, 35)">
            <rect
              width="80"
              height="120"
              rx="12"
              fill="#0c1424"
              stroke="#8eb8c4"
              strokeOpacity="0.6"
              strokeWidth="1.3"
            />
            <text
              x="40"
              y="24"
              textAnchor="middle"
              fill="#8eb8c4"
              fontSize="9"
              fontFamily="Space Mono, monospace"
            >
              02 CORE
            </text>
            <circle
              cx="40"
              cy="60"
              r="18"
              fill="rgba(142,184,196,0.14)"
              stroke="#8eb8c4"
              strokeWidth="1.1"
            />
            <circle cx="40" cy="60" r="6.5" fill="#d4b48a" />
            <text x="40" y="96" textAnchor="middle" fill="#eef3f7" fontSize="10" fontWeight="600">
              {active.modelNode.split(' ')[0]}
            </text>
            <text x="40" y="110" textAnchor="middle" fill="#94a3b8" fontSize="8.8">
              {active.modelNode.split(' ').slice(1, 3).join(' ')}
            </text>
          </g>

          {/* Stage 3: Output */}
          <g transform="translate(294, 63)">
            <rect
              width="112"
              height="64"
              rx="10"
              fill="#090e1a"
              stroke="#8eb8c4"
              strokeOpacity="0.5"
              strokeWidth="1.1"
            />
            <text x="10" y="22" fill="#8eb8c4" fontSize="8.5" fontFamily="Space Mono, monospace">
              03 PRODUCT
            </text>
            <text x="10" y="40" fill="#eef3f7" fontSize="9.5" fontWeight="600">
              {active.outputNode.split(' ').slice(0, 2).join(' ')}
            </text>
            <text x="10" y="54" fill="#94a3b8" fontSize="8.2">
              {active.outputNode.split(' ').slice(2).join(' ')}
            </text>
          </g>
        </svg>
      </div>

      {/* Stack Pills + Context Caption */}
      <div className="mt-4 space-y-2.5">
        <div className="flex flex-wrap gap-1.5">
          {active.stackTags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
        <p className="text-xs text-slate-400">{active.caption}</p>
      </div>
    </SpotlightCard>
  );
};

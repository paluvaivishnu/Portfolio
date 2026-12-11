import React, { useState } from 'react';
import { Crosshair, Grid, Layers, Sparkles, Recycle, FileCheck2, Radio } from 'lucide-react';
import type { ProjectVisualType } from '../data/projects';

interface ProjectVisualProps {
  type: ProjectVisualType;
  caption: string;
}

const BullseyeVisual: React.FC = () => {
  const [showOverlay, setShowOverlay] = useState(true);
  const [showWarpGrid, setShowWarpGrid] = useState(true);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
          YOLOv11 + OpenCV Calibration
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowOverlay((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-[10px] transition-colors cursor-pointer ${
              showOverlay
                ? 'border-cyan-400/50 bg-cyan-500/15 text-cyan-200'
                : 'border-white/10 bg-white/5 text-slate-400'
            }`}
          >
            <Crosshair className="h-3 w-3" aria-hidden="true" />
            <span>Detections</span>
          </button>
          <button
            type="button"
            onClick={() => setShowWarpGrid((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-[10px] transition-colors cursor-pointer ${
              showWarpGrid
                ? 'border-violet-400/50 bg-violet-500/15 text-violet-200'
                : 'border-white/10 bg-white/5 text-slate-400'
            }`}
          >
            <Grid className="h-3 w-3" aria-hidden="true" />
            <span>Warp Grid</span>
          </button>
        </div>
      </div>

      <svg
        viewBox="0 0 360 220"
        className="h-auto w-full rounded-xl border border-white/[0.08] bg-[#060a14]"
        role="img"
        aria-label="Design illustration of Archery Board AI target detection and perspective warp calibration"
      >
        {/* Subtle calibration grid */}
        {showWarpGrid && (
          <g stroke="rgba(139,92,246,0.22)" strokeWidth="0.75" strokeDasharray="3 3">
            <line x1="70" y1="22" x2="290" y2="22" />
            <line x1="70" y1="198" x2="290" y2="198" />
            <line x1="70" y1="22" x2="70" y2="198" />
            <line x1="290" y1="22" x2="290" y2="198" />
            <line x1="180" y1="14" x2="180" y2="206" />
            <line x1="60" y1="110" x2="300" y2="110" />
            {/* Corner warp calibration markers */}
            <path d="M70 34 L70 22 L82 22" fill="none" stroke="#a78bfa" strokeWidth="1.6" strokeDasharray="none" />
            <path d="M278 22 L290 22 L290 34" fill="none" stroke="#a78bfa" strokeWidth="1.6" strokeDasharray="none" />
            <path d="M70 186 L70 198 L82 198" fill="none" stroke="#a78bfa" strokeWidth="1.6" strokeDasharray="none" />
            <path d="M278 198 L290 198 L290 186" fill="none" stroke="#a78bfa" strokeWidth="1.6" strokeDasharray="none" />
          </g>
        )}

        {/* Archery Target Concentric Rings */}
        <g transform="translate(180, 110)">
          <circle r="76" fill="#e2e8f0" stroke="#334155" strokeWidth="1" />
          <circle r="62" fill="#1e293b" stroke="#475569" strokeWidth="0.9" />
          <circle r="48" fill="#2563eb" stroke="#1d4ed8" strokeWidth="0.9" />
          <circle r="34" fill="#dc2626" stroke="#b91c1c" strokeWidth="0.9" />
          <circle r="19" fill="#facc15" stroke="#eab308" strokeWidth="0.9" />
          <circle r="8" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.8" />
          <circle r="1.8" fill="#0f172a" />
        </g>

        {/* CV Detection Bounding Boxes & Impact Markers */}
        {showOverlay && (
          <g>
            {/* Target Face Bounding Box */}
            <rect
              x="98"
              y="28"
              width="164"
              height="164"
              rx="4"
              fill="none"
              stroke="#22d3ee"
              strokeWidth="1.5"
              strokeDasharray="6 3"
            />
            <rect x="98" y="13" width="110" height="15" rx="3" fill="#0891b2" />
            <text x="103" y="23.5" fill="#f8fafc" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              target_face [YOLO11]
            </text>

            {/* Impact Point 1 (Inner Gold) */}
            <circle cx="174" cy="105" r="5" fill="#22d3ee" fillOpacity="0.25" stroke="#22d3ee" strokeWidth="1.5" />
            <circle cx="174" cy="105" r="2" fill="#22d3ee" />
            <line x1="174" y1="105" x2="264" y2="58" stroke="#22d3ee" strokeWidth="1" strokeDasharray="2 2" />
            <rect x="262" y="42" width="90" height="26" rx="4" fill="#0f172a" stroke="#22d3ee" strokeWidth="0.9" />
            <text x="268" y="53" fill="#22d3ee" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              IMPACT #1
            </text>
            <text x="268" y="63" fill="#cbd5e1" fontSize="7" fontFamily="JetBrains Mono, monospace">
              Ring: Inner Zone
            </text>

            {/* Impact Point 2 (Red Ring) */}
            <circle cx="204" cy="126" r="5" fill="#a78bfa" fillOpacity="0.25" stroke="#a78bfa" strokeWidth="1.5" />
            <circle cx="204" cy="126" r="2" fill="#a78bfa" />
            <line x1="204" y1="126" x2="264" y2="152" stroke="#a78bfa" strokeWidth="1" strokeDasharray="2 2" />
            <rect x="262" y="140" width="90" height="26" rx="4" fill="#0f172a" stroke="#a78bfa" strokeWidth="0.9" />
            <text x="268" y="151" fill="#c4b5fd" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              IMPACT #2
            </text>
            <text x="268" y="161" fill="#cbd5e1" fontSize="7" fontFamily="JetBrains Mono, monospace">
              Spatial Calibrated
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

const BrandForgeVisual: React.FC = () => {
  const palettes = [
    { name: 'Electric Violet', primary: '#7c3aed', secondary: '#22d3ee', bg: '#11162b' },
    { name: 'Cobalt Pulse', primary: '#2563eb', secondary: '#38bdf8', bg: '#0c1629' },
    { name: 'Amber Studio', primary: '#ea580c', secondary: '#facc15', bg: '#1c120d' },
  ];
  const [paletteIdx, setPaletteIdx] = useState(0);
  const active = palettes[paletteIdx];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-violet-300">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Konva.js Canvas + Gemini Copy</span>
        </span>
        <div className="flex items-center gap-1.5" role="group" aria-label="Brand kit palette switcher">
          {palettes.map((p, idx) => (
            <button
              key={p.name}
              type="button"
              onClick={() => setPaletteIdx(idx)}
              title={`Preview ${p.name} brand kit`}
              aria-label={`Select ${p.name} brand kit`}
              className={`h-5 w-5 rounded-full border transition-transform cursor-pointer ${
                idx === paletteIdx ? 'scale-110 border-white' : 'border-white/25 opacity-70 hover:opacity-100'
              }`}
              style={{ background: `linear-gradient(135deg, ${p.primary}, ${p.secondary})` }}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-2.5 rounded-xl border border-white/[0.08] bg-[#060a14] p-3">
        {/* Left Inspector Sidebar */}
        <div className="col-span-4 flex flex-col justify-between rounded-lg border border-white/[0.06] bg-[#0c1222] p-2.5">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
              Brand Kit
            </p>
            <p className="mt-1 text-[11px] font-medium text-slate-200">{active.name}</p>
            <div className="mt-2 flex gap-1.5">
              <span className="h-4 w-4 rounded" style={{ backgroundColor: active.primary }} />
              <span className="h-4 w-4 rounded" style={{ backgroundColor: active.secondary }} />
              <span className="h-4 w-4 rounded border border-white/20 bg-slate-100" />
            </div>
          </div>

          <div className="mt-3 space-y-1.5 border-t border-white/[0.06] pt-2">
            <div className="flex items-center gap-1 text-[10px] text-slate-300">
              <Layers className="h-3 w-3 text-cyan-300" aria-hidden="true" />
              <span>Canvas Layers</span>
            </div>
            <div className="rounded bg-white/[0.04] px-1.5 py-1 font-mono text-[9px] text-slate-400">
              T Headline Layer
            </div>
            <div className="rounded bg-white/[0.04] px-1.5 py-1 font-mono text-[9px] text-slate-400">
              [] Visual Frame
            </div>
          </div>
        </div>

        {/* Center Poster Canvas Preview */}
        <div className="col-span-8 flex flex-col justify-between rounded-lg border border-dashed border-cyan-400/35 p-3 transition-colors" style={{ backgroundColor: active.bg }}>
          <div className="flex items-center justify-between">
            <span className="rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold text-white" style={{ backgroundColor: active.primary }}>
              GEMINI COPY
            </span>
            <span className="rounded border border-white/20 bg-black/30 px-1.5 py-0.5 font-mono text-[9px] text-slate-200">
              PNG EXPORT
            </span>
          </div>

          <div className="my-4 rounded-md border border-white/15 bg-black/25 p-3">
            <div className="h-1.5 w-12 rounded-full" style={{ backgroundColor: active.secondary }} />
            <p className="mt-2 font-display text-sm font-bold leading-snug text-white">
              Launch Faster With Unified Brand Kits
            </p>
            <p className="mt-1 text-[10px] leading-relaxed text-slate-300">
              AI-generated campaign copy &amp; drag-and-drop visual layout.
            </p>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] text-slate-400">1080 × 1350px</span>
            <span
              className="rounded px-2 py-0.5 text-[9px] font-semibold text-slate-950"
              style={{ backgroundColor: active.secondary }}
            >
              Brand CTA
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const WasteCityVisual: React.FC = () => {
  const streams = [
    { label: 'Plastic / PET', bin: 'Recyclable Stream', color: 'border-cyan-400/50 text-cyan-300 bg-cyan-500/10' },
    { label: 'Organic Matter', bin: 'Compost Stream', color: 'border-emerald-400/50 text-emerald-300 bg-emerald-500/10' },
    { label: 'E-Waste Module', bin: 'Hazardous / Recovery', color: 'border-violet-400/50 text-violet-300 bg-violet-500/10' },
  ];

  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#060a14] p-3.5">
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-300">
          <Recycle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>YOLOv11m + MobileNet Classification</span>
        </span>
        <span className="font-mono text-[10px] text-slate-400">Smart City Pipeline</span>
      </div>
      <div className="mt-3 grid gap-2">
        {streams.map((s) => (
          <div
            key={s.label}
            className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#0b1120] px-3 py-2"
          >
            <div className="flex items-center gap-2">
              <span className={`rounded border px-1.5 py-0.5 font-mono text-[9px] ${s.color}`}>
                DETECTED
              </span>
              <span className="text-xs font-medium text-slate-200">{s.label}</span>
            </div>
            <span className="font-mono text-[10px] text-slate-400">→ {s.bin}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const PrajaVaradhiVisual: React.FC = () => {
  const stages = [
    { step: 'Registered', detail: 'Citizen Portal Form', active: false },
    { step: 'Authenticated', detail: 'JWT Role Verification', active: false },
    { step: 'In Administration', detail: 'REST API + MongoDB', active: true },
  ];

  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#060a14] p-3.5">
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-blue-300">
          <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Andhra Pradesh Civic Workflow</span>
        </span>
        <span className="font-mono text-[10px] text-slate-400">Express + MongoDB</span>
      </div>
      <div className="mt-3 space-y-2">
        {stages.map((st, idx) => (
          <div
            key={st.step}
            className={`flex items-center justify-between rounded-lg border px-3 py-2 ${
              st.active
                ? 'border-blue-400/40 bg-blue-500/10'
                : 'border-white/[0.07] bg-[#0b1120]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[10px] text-slate-400">0{idx + 1}</span>
              <span className="text-xs font-medium text-slate-100">{st.step}</span>
            </div>
            <span className="font-mono text-[10px] text-slate-400">{st.detail}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const BidSphereVisual: React.FC = () => (
  <div className="rounded-xl border border-white/[0.08] bg-[#060a14] p-3.5">
    <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-cyan-300">
        <Radio className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Socket.IO Live Bid Stream</span>
      </span>
      <span className="rounded border border-violet-400/30 bg-violet-500/10 px-1.5 py-0.5 font-mono text-[9px] text-violet-200">
        Proxy Bid + Gemini AI
      </span>
    </div>
    <div className="mt-3 grid grid-cols-2 gap-2">
      <div className="rounded-lg border border-white/[0.07] bg-[#0b1120] p-2.5">
        <p className="font-mono text-[9px] text-slate-400">AUTH &amp; ACCESS</p>
        <p className="mt-1 text-xs font-medium text-slate-200">JWT + Google OAuth + RBAC</p>
      </div>
      <div className="rounded-lg border border-white/[0.07] bg-[#0b1120] p-2.5">
        <p className="font-mono text-[9px] text-slate-400">PAYMENTS &amp; ALERTS</p>
        <p className="mt-1 text-xs font-medium text-slate-200">Razorpay + Twilio SMS</p>
      </div>
    </div>
  </div>
);

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ type, caption }) => {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#080d19] p-4">
      {type === 'bullseye' && <BullseyeVisual />}
      {type === 'brandforge' && <BrandForgeVisual />}
      {type === 'wastecity' && <WasteCityVisual />}
      {type === 'prajavaradhi' && <PrajaVaradhiVisual />}
      {type === 'bidsphere' && <BidSphereVisual />}

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5">
        <span className="font-mono text-[10px] text-slate-400">{caption}</span>
        <span className="shrink-0 rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[9px] uppercase text-slate-400">
          Illustration
        </span>
      </div>
    </div>
  );
};

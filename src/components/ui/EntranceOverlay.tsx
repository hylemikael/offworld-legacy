'use client';

import React from 'react';
import { Compass, Volume2, VolumeX, Eye, ArrowRight } from 'lucide-react';

interface EntranceOverlayProps {
  onEnter: () => void;
  audioActive: boolean;
  onToggleAudio: () => void;
}

export function EntranceOverlay({
  onEnter,
  audioActive,
  onToggleAudio,
}: EntranceOverlayProps) {
  return (
    <div className="absolute inset-0 z-20 flex flex-col justify-between p-8 md:p-14 pointer-events-none select-none bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/60">
      {/* Top Header */}
      <header className="flex justify-between items-center pointer-events-auto">
        <div className="flex items-center space-x-3">
          <div className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse-subtle" />
          <span className="text-xs uppercase tracking-[0.28em] text-slate-300 font-medium">
            Orbital Museum Facility // Node 04
          </span>
        </div>

        <button
          onClick={onToggleAudio}
          className="flex items-center space-x-2 px-3 py-1.5 rounded-full glass-panel hover:bg-slate-800/60 transition-colors text-xs text-slate-300 tracking-wider"
          title="Toggle Environmental Audio"
        >
          {audioActive ? <Volume2 size={14} className="text-sky-400" /> : <VolumeX size={14} className="text-slate-400" />}
          <span>{audioActive ? 'AUDIO ACTIVE' : 'AUDIO MUTED'}</span>
        </button>
      </header>

      {/* Main Center Content */}
      <div className="max-w-2xl pointer-events-auto space-y-6">
        <div className="space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-slate-900/80 border border-slate-700/60 text-[11px] font-mono tracking-widest text-sky-400 uppercase">
            <span>NASA Historical Spacecraft & Instrumentation</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-light tracking-tight text-white leading-tight">
            OFFWORLD <br />
            <span className="font-semibold tracking-wider text-slate-100">LEGACY</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light max-w-xl">
            An interactive architectural sanctuary dedicated to unheralded missions,
            retired probes, and foundational scientific milestones in deep space exploration.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <button
            onClick={onEnter}
            className="group relative inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-lg bg-white text-slate-950 font-medium text-sm tracking-wider uppercase transition-all duration-300 hover:bg-sky-50 hover:shadow-[0_0_30px_-5px_rgba(56,189,248,0.5)] active:scale-[0.98]"
          >
            <span>Enter Museum</span>
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>

          <div className="flex items-center space-x-3 text-xs text-slate-400 px-2 font-mono">
            <Eye size={14} className="text-sky-400 shrink-0" />
            <span>Interactive 3D Environment • LEO 420 km</span>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <footer className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2 text-xs text-slate-400 font-mono tracking-wider pointer-events-auto border-t border-slate-800/40 pt-4">
        <div className="flex items-center space-x-4">
          <span>LAT: 51.64°</span>
          <span>ALT: 420.4 KM</span>
          <span>VEL: 7.66 KM/S</span>
        </div>
        <div className="text-slate-400">
          PHASE 1 FOUNDATION // IMMERSIVE ARCHITECTURE
        </div>
      </footer>
    </div>
  );
}

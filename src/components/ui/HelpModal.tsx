'use client';

import React from 'react';
import { X, MousePointer, Move, ZoomIn, Footprints, Key, Layers, Compass } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function HelpModal({ isOpen, onClose }: HelpModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm pointer-events-auto">
      <div className="relative w-full max-w-xl glass-panel rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-700/80 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex justify-between items-start mb-6 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl font-light text-white tracking-wide">
              EXPLORATION & ARCHITECTURAL CONTROLS
            </h2>
            <p className="text-xs text-sky-400 font-mono tracking-wider mt-1">
              OFFWORLD LEGACY • PHASE 2 SPECIFICATION
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Control items */}
        <div className="space-y-3.5 text-xs sm:text-sm text-slate-300">
          <div className="flex items-start space-x-3.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <Footprints size={18} className="text-sky-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white font-medium block">First-Person Movement (W, A, S, D)</strong>
              <span>Use <strong>W</strong> (Forward), <strong>S</strong> (Backward), <strong>A</strong> (Left), and <strong>D</strong> (Right) to walk through the central atrium and wings. Hold <strong>Shift</strong> to sprint.</span>
            </div>
          </div>

          <div className="flex items-start space-x-3.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <Move size={18} className="text-sky-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white font-medium block">Mouse Look & Pointer Lock</strong>
              <span>Click the screen to capture the mouse and look freely in 360°. Press <strong>ESC</strong> at any time to release the mouse cursor.</span>
            </div>
          </div>

          <div className="flex items-start space-x-3.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <Key size={18} className="text-sky-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white font-medium block">Exhibit Interaction (E / Click)</strong>
              <span>Approach any exhibition platform until the <strong>[E]</strong> prompt appears, then press <strong>E</strong> or click to open the archival specification drawer.</span>
            </div>
          </div>

          <div className="flex items-start space-x-3.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <Compass size={18} className="text-sky-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white font-medium block">Mode Switcher & Wing Quick-Travel</strong>
              <span>Toggle between <strong>FIRST-PERSON</strong> walk mode and <strong>ORBIT VIEW</strong> using the top HUD button, or jump directly between wings using the bottom navigation bar.</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-white text-slate-950 font-medium text-xs tracking-wider uppercase hover:bg-sky-50 transition-colors"
          >
            Acknowledge & Explore
          </button>
        </div>
      </div>
    </div>
  );
}

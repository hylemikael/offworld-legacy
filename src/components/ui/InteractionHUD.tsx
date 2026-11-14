'use client';

import React from 'react';
import { Eye, Key, Move, Sparkles } from 'lucide-react';
import { ExhibitPlatformData } from '@/utils/types';
import { NavigationMode } from '../museum/camera/CameraController';

interface InteractionHUDProps {
  mode: NavigationMode;
  isPointerLocked: boolean;
  nearbyExhibit: ExhibitPlatformData | null;
  exhibitDistance: number;
  onRequestPointerLock: () => void;
  onOpenExhibit: (exhibit: ExhibitPlatformData) => void;
  isModalOpen: boolean;
}

export function InteractionHUD({
  mode,
  isPointerLocked,
  nearbyExhibit,
  exhibitDistance,
  onRequestPointerLock,
  onOpenExhibit,
  isModalOpen,
}: InteractionHUDProps) {
  if (mode !== 'first_person' || isModalOpen) {
    return null;
  }

  return (
    <div className="absolute inset-0 pointer-events-none z-20 flex flex-col justify-between items-center p-6 select-none">
      {/* 1. Subtle Center Reticle / Crosshair */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
            nearbyExhibit
              ? 'bg-sky-400 scale-150 shadow-[0_0_12px_#38bdf8]'
              : 'border border-slate-400/60 bg-transparent scale-100'
          }`}
        />
        {/* Subtle crosshair brackets when near exhibit */}
        {nearbyExhibit && (
          <div className="absolute w-8 h-8 border border-sky-400/40 rounded-full animate-ping pointer-events-none" />
        )}
      </div>

      {/* 2. Top/Center Interaction Prompt (When near an exhibit) */}
      <div className="w-full flex justify-center mt-20">
        {nearbyExhibit && (
          <div
            onClick={() => onOpenExhibit(nearbyExhibit)}
            className="pointer-events-auto cursor-pointer glass-panel px-5 py-3 rounded-2xl flex items-center space-x-3.5 shadow-2xl border border-sky-500/50 bg-slate-950/80 animate-in fade-in zoom-in-95 duration-200 hover:border-sky-400 transition-all"
          >
            <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-sky-500 text-slate-950 font-bold font-mono text-xs shadow-md">
              E
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-sky-400 font-semibold">
                  Interact with Archival Exhibit
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  {exhibitDistance.toFixed(1)}m
                </span>
              </div>
              <div className="text-sm font-medium text-white tracking-wide">
                {nearbyExhibit.name}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 3. Instruction Overlay (Visible when pointer lock is released or before first click) */}
      {!isPointerLocked && (
        <div
          onClick={onRequestPointerLock}
          className="pointer-events-auto cursor-pointer glass-panel p-6 sm:p-8 rounded-2xl max-w-md w-full text-center space-y-4 shadow-2xl border border-slate-700/80 bg-slate-950/85 backdrop-blur-md mb-24 animate-in fade-in slide-in-from-bottom-4 duration-300 hover:border-sky-400/60 transition-all"
        >
          <div className="w-10 h-10 mx-auto rounded-full bg-sky-500/10 border border-sky-400/30 flex items-center justify-center text-sky-400">
            <Move size={20} />
          </div>

          <div className="space-y-1">
            <h3 className="text-base font-semibold text-white tracking-wide">
              CLICK TO EXPLORE IN FIRST-PERSON
            </h3>
            <p className="text-xs text-slate-300 font-light">
              Walk through the central rotunda, panoramic observation deck, and both wings.
            </p>
          </div>

          {/* Controls Quick Reference Grid */}
          <div className="grid grid-cols-2 gap-2 text-left pt-2 font-mono text-[11px] text-slate-300">
            <div className="p-2 rounded bg-slate-900/70 border border-slate-800">
              <span className="text-sky-400 font-bold">W A S D</span> — Walk
            </div>
            <div className="p-2 rounded bg-slate-900/70 border border-slate-800">
              <span className="text-sky-400 font-bold">SHIFT</span> — Sprint
            </div>
            <div className="p-2 rounded bg-slate-900/70 border border-slate-800">
              <span className="text-sky-400 font-bold">MOUSE</span> — Look Around
            </div>
            <div className="p-2 rounded bg-slate-900/70 border border-slate-800">
              <span className="text-sky-400 font-bold">E / CLICK</span> — Inspect
            </div>
          </div>

          <div className="text-[10px] text-slate-400 font-mono pt-1">
            Press <strong className="text-slate-200">ESC</strong> at any time to release the mouse cursor.
          </div>
        </div>
      )}
    </div>
  );
}

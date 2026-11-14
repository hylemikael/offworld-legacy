'use client';

import React from 'react';
import {
  Volume2,
  Volume1,
  VolumeX,
  HelpCircle,
  RotateCcw,
  Footprints,
  Compass,
} from 'lucide-react';
import { CameraViewpoint, CameraViewpointId, MuseumTelemetry } from '@/utils/types';
import { MUSEUM_TELEMETRY } from '@/data/museumData';
import { NavigationMode } from '../museum/camera/CameraController';

interface MuseumHUDProps {
  mode: NavigationMode;
  onToggleMode: () => void;
  currentViewpoint: CameraViewpoint;
  onChangeViewpoint: (id: CameraViewpointId) => void;
  audioActive: boolean;
  onToggleAudio: () => void;
  volume: number;
  onVolumeChange: (volume: number) => void;
  onOpenHelp: () => void;
  onExitToEntrance: () => void;
}

export function MuseumHUD({
  mode,
  onToggleMode,
  currentViewpoint,
  onChangeViewpoint,
  audioActive,
  onToggleAudio,
  volume,
  onVolumeChange,
  onOpenHelp,
  onExitToEntrance,
}: MuseumHUDProps) {
  const navigationItems: { id: CameraViewpointId; label: string; wing: string }[] = [
    { id: 'central_atrium', label: 'Central Atrium', wing: 'Rotunda' },
    { id: 'panoramic_window', label: 'Observation Deck', wing: 'LEO View' },
    { id: 'wing_alpha', label: 'Wing Alpha', wing: 'Deep Space' },
    { id: 'wing_beta', label: 'Wing Beta', wing: 'Planetary' },
    { id: 'section_moon', label: 'The Moon', wing: 'Lunar Legacy' },
    { id: 'section_mars', label: 'The Red Planet', wing: 'Mars Legacy' },
    { id: 'overview', label: 'Mezzanine View', wing: 'Facility' },
  ];

  return (
    <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-4 sm:p-6 select-none">
      {/* Top Telemetry Header */}
      <header className="flex justify-between items-start pointer-events-auto gap-4">
        {/* Left Branding & Status */}
        <div className="glass-panel px-4 py-2.5 rounded-lg flex items-center space-x-3.5">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse-subtle" />
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold tracking-widest text-white uppercase">
                OFFWORLD LEGACY
              </span>
              <span className="text-[10px] text-sky-400 font-mono">NODE 04</span>
            </div>
            <div className="text-[11px] text-slate-300 font-mono tracking-tight flex items-center space-x-2">
              <span>{currentViewpoint.label}</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">{MUSEUM_TELEMETRY.stationCoordinates}</span>
            </div>
          </div>
        </div>

        {/* Center / Right Telemetry Widget & Quick Action Controls */}
        <div className="flex items-center space-x-2">
          {/* Mode Switcher: Walk vs Orbit */}
          <button
            onClick={onToggleMode}
            className={`glass-panel px-3 py-2 rounded-lg transition-all text-xs font-mono tracking-wider flex items-center space-x-1.5 ${
              mode === 'first_person'
                ? 'bg-sky-500/20 border-sky-400 text-sky-300 shadow-[0_0_15px_-3px_rgba(56,189,248,0.4)]'
                : 'text-slate-300 hover:bg-slate-800/80'
            }`}
            title="Toggle between First-Person Walk and Aerial Orbit View"
          >
            {mode === 'first_person' ? (
              <>
                <Footprints size={14} className="text-sky-400" />
                <span>FIRST-PERSON</span>
              </>
            ) : (
              <>
                <Compass size={14} className="text-slate-400" />
                <span>ORBIT VIEW</span>
              </>
            )}
          </button>

          {/* Telemetry pill (hidden on small screens) */}
          <div className="hidden lg:flex items-center space-x-3 glass-panel px-3.5 py-2 rounded-lg font-mono text-xs text-slate-300">
            <span>ALT: <strong className="text-sky-300 font-normal">{MUSEUM_TELEMETRY.orbitalAltitudeKm} km</strong></span>
            <span className="text-slate-600">|</span>
            <span>VEL: <strong className="text-sky-300 font-normal">{MUSEUM_TELEMETRY.orbitalVelocityKms} km/s</strong></span>
            <span className="text-slate-600">|</span>
            <span>INC: <strong className="text-sky-300 font-normal">{MUSEUM_TELEMETRY.orbitalInclinationDeg}°</strong></span>
          </div>

          {/* Audio Controls (Mute/Unmute & Volume Slider) */}
          <div className="glass-panel px-3 py-1.5 rounded-lg flex items-center space-x-2 text-slate-300">
            <button
              onClick={onToggleAudio}
              className="p-1 rounded hover:text-white transition-colors focus:outline-none"
              title={audioActive && volume > 0 ? 'Mute Audio' : 'Unmute Audio'}
            >
              {!audioActive || volume === 0 ? (
                <VolumeX size={16} className="text-slate-400" />
              ) : volume < 0.4 ? (
                <Volume1 size={16} className="text-sky-400" />
              ) : (
                <Volume2 size={16} className="text-sky-400" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={audioActive ? volume : 0}
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              className="w-16 sm:w-20 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-400"
              title={`Master Volume: ${Math.round((audioActive ? volume : 0) * 100)}%`}
            />
            <span className="text-[10px] font-mono text-slate-400 w-6 text-right select-none">
              {Math.round((audioActive ? volume : 0) * 100)}%
            </span>
          </div>

          {/* Help Toggle */}
          <button
            onClick={onOpenHelp}
            className="glass-panel p-2.5 rounded-lg hover:bg-slate-800/80 transition-colors text-slate-300"
            title="Navigation Guide"
          >
            <HelpCircle size={16} />
          </button>

          {/* Return to Entrance */}
          <button
            onClick={onExitToEntrance}
            className="glass-panel px-3 py-2 rounded-lg hover:bg-slate-800/80 transition-colors text-xs font-mono tracking-wider text-slate-300 flex items-center space-x-1.5"
            title="Return to Entrance Overview"
          >
            <RotateCcw size={14} />
            <span className="hidden sm:inline">ENTRANCE</span>
          </button>
        </div>
      </header>

      {/* Bottom Wing & Viewpoint Navigation Bar */}
      <footer className="flex flex-col items-center gap-3 pointer-events-auto w-full max-w-4xl mx-auto">
        {/* Navigation Selector Bar */}
        <nav className="glass-panel p-1.5 rounded-xl flex items-center space-x-1 overflow-x-auto max-w-full shadow-2xl border border-slate-700/50">
          {navigationItems.map((item) => {
            const isActive = currentViewpoint.id === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onChangeViewpoint(item.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-medium tracking-wide transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-slate-950 font-semibold shadow-md'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <span>{item.label}</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                  isActive ? 'bg-slate-200 text-slate-800' : 'bg-slate-800/80 text-sky-400'
                }`}>
                  {item.wing}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Minimal interaction prompt depending on mode */}
        <div className="text-[11px] text-slate-400 font-mono tracking-wider bg-slate-950/60 px-3 py-1 rounded-full border border-slate-800/50 backdrop-blur-sm">
          {mode === 'first_person' ? (
            <span>[W][A][S][D] WALK • [SHIFT] SPRINT • [MOUSE] LOOK • [E] INTERACT • [ESC] CURSOR</span>
          ) : (
            <span>DRAG TO ROTATE VIEW • SCROLL TO ZOOM • CLICK PLATFORMS TO INSPECT</span>
          )}
        </div>
      </footer>
    </div>
  );
}

'use client';

import React, { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { CAMERA_VIEWPOINTS } from '@/data/museumData';
import { CameraViewpoint, CameraViewpointId, ExhibitPlatformData } from '@/utils/types';
import { EntranceOverlay } from '@/components/ui/EntranceOverlay';
import { MuseumHUD } from '@/components/ui/MuseumHUD';
import { InteractionHUD } from '@/components/ui/InteractionHUD';
import { ExhibitModal } from '@/components/ui/ExhibitModal';
import { HelpModal } from '@/components/ui/HelpModal';
import { soundSystem } from '@/utils/audio';
import { NavigationMode } from '@/components/museum/camera/CameraController';

// Dynamically import Three.js Canvas with SSR disabled to ensure WebGL only initializes on the client
const MuseumCanvas = dynamic(
  () => import('@/components/museum/MuseumCanvas').then((mod) => mod.MuseumCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 text-slate-300 font-mono text-xs tracking-widest uppercase">
        <div className="w-8 h-8 border-2 border-sky-400 border-t-transparent rounded-full animate-spin mb-4" />
        <span>Initializing 3D Architectural Environment...</span>
      </div>
    ),
  }
);

export default function MuseumPage() {
  const [isInsideMuseum, setIsInsideMuseum] = useState(false);
  const [navigationMode, setNavigationMode] = useState<NavigationMode>('first_person');
  const [currentViewpoint, setCurrentViewpoint] = useState<CameraViewpoint>(
    CAMERA_VIEWPOINTS.overview
  );
  const [selectedPlatform, setSelectedPlatform] = useState<ExhibitPlatformData | null>(null);
  const [audioActive, setAudioActive] = useState(false);
  const [volume, setVolume] = useState(0.75);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isPointerLocked, setIsPointerLocked] = useState(false);
  const [nearbyExhibit, setNearbyExhibit] = useState<ExhibitPlatformData | null>(null);
  const [exhibitDistance, setExhibitDistance] = useState<number>(999);
  const [isInspectMode, setIsInspectMode] = useState(false);

  // Initialize audio preferences from session
  React.useEffect(() => {
    setAudioActive(!soundSystem.isMute());
    setVolume(soundSystem.getVolume());
  }, []);

  // Toggle procedural audio ambience & mute state
  const handleToggleAudio = () => {
    if (!soundSystem.isAmbienceActive()) {
      soundSystem.startAmbience();
      soundSystem.setMuted(false);
      setAudioActive(true);
    } else {
      const isMuted = soundSystem.toggleMute();
      setAudioActive(!isMuted);
    }
  };

  // Adjust master volume
  const handleVolumeChange = (newVol: number) => {
    soundSystem.setVolume(newVol);
    setVolume(newVol);
    if (newVol > 0 && soundSystem.isMute()) {
      soundSystem.setMuted(false);
      setAudioActive(true);
    } else if (newVol === 0) {
      soundSystem.setMuted(true);
      setAudioActive(false);
    }
  };

  // Entrance action: enter first-person exploration in the central atrium
  const handleEnterMuseum = () => {
    setIsInsideMuseum(true);
    setNavigationMode('first_person');
    setCurrentViewpoint(CAMERA_VIEWPOINTS.central_atrium);
    // User interaction gesture: initialize Web Audio context and start soft ambience
    if (!soundSystem.isMute()) {
      soundSystem.startAmbience();
      setAudioActive(true);
    }
  };

  // Return to entrance overview
  const handleExitToEntrance = () => {
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
    setIsInsideMuseum(false);
    setSelectedPlatform(null);
    setNavigationMode('orbit');
    setCurrentViewpoint(CAMERA_VIEWPOINTS.overview);
  };

  // Toggle between First-Person Walk Mode and Aerial Orbit Mode
  const handleToggleMode = () => {
    if (navigationMode === 'first_person') {
      if (document.pointerLockElement) {
        document.exitPointerLock();
      }
      setNavigationMode('orbit');
    } else {
      setNavigationMode('first_person');
    }
  };

  // Switch viewpoint from HUD (teleports player in first-person mode or moves camera in orbit mode)
  const handleChangeViewpoint = (viewpointId: CameraViewpointId) => {
    if (CAMERA_VIEWPOINTS[viewpointId]) {
      setCurrentViewpoint(CAMERA_VIEWPOINTS[viewpointId]);
      if (selectedPlatform && selectedPlatform.viewpointId !== viewpointId) {
        setSelectedPlatform(null);
      }
    }
  };

  // Platform selection (from 3D direct click)
  const handleSelectPlatform = useCallback((platform: ExhibitPlatformData | null) => {
    setSelectedPlatform(platform);
    if (platform && document.pointerLockElement) {
      document.exitPointerLock();
    }
  }, []);

  // Exhibit interaction (from E key or prompt click)
  const handleInteractExhibit = useCallback((exhibit: ExhibitPlatformData) => {
    soundSystem.playInteract();
    setSelectedPlatform(exhibit);
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
  }, []);

  // Proximity callback from FirstPersonController
  const handleNearExhibit = useCallback(
    (exhibit: ExhibitPlatformData | null, distance: number) => {
      setNearbyExhibit(exhibit);
      setExhibitDistance(distance);
    },
    []
  );

  // Focus camera directly onto the selected platform
  const handleFocusPlatform = () => {
    if (selectedPlatform && CAMERA_VIEWPOINTS[selectedPlatform.viewpointId]) {
      setCurrentViewpoint(CAMERA_VIEWPOINTS[selectedPlatform.viewpointId]);
    }
  };

  // Toggle 360 inspection mode inside exhibit modal
  const handleToggleInspect = () => {
    if (!isInspectMode) {
      setIsInspectMode(true);
      setNavigationMode('orbit');
      handleFocusPlatform();
    } else {
      setIsInspectMode(false);
      setNavigationMode('first_person');
    }
  };

  // Close exhibit modal and return to exploration
  const handleCloseExhibit = () => {
    soundSystem.playCloseExhibit();
    setSelectedPlatform(null);
    setIsInspectMode(false);
    if (isInsideMuseum) {
      setNavigationMode('first_person');
    }
  };

  // Request pointer lock when canvas is clicked in first person mode
  const handleRequestPointerLock = () => {
    if (navigationMode === 'first_person' && isInsideMuseum && !selectedPlatform && !isHelpOpen) {
      const canvasEl = document.querySelector('canvas');
      if (canvasEl) {
        try {
          canvasEl.requestPointerLock();
        } catch {
          // Handled by browser security context
        }
      }
    }
  };

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-slate-950">
      {/* 1. Main 3D WebGL Museum Canvas */}
      <MuseumCanvas
        mode={navigationMode}
        currentViewpoint={currentViewpoint}
        isInsideMuseum={isInsideMuseum}
        selectedPlatform={selectedPlatform}
        onSelectPlatform={handleSelectPlatform}
        onNearExhibit={handleNearExhibit}
        onInteractExhibit={handleInteractExhibit}
        onPointerLockChange={setIsPointerLocked}
        onCanvasClick={handleRequestPointerLock}
        isInspectMode={isInspectMode}
      />

      {/* 2. Entrance Screen Overlay (Visible prior to entering) */}
      {!isInsideMuseum && (
        <EntranceOverlay
          onEnter={handleEnterMuseum}
          audioActive={audioActive}
          onToggleAudio={handleToggleAudio}
        />
      )}

      {/* 3. Museum HUD Navigation (Visible when inside the museum) */}
      {isInsideMuseum && (
        <>
          <MuseumHUD
            mode={navigationMode}
            onToggleMode={handleToggleMode}
            currentViewpoint={currentViewpoint}
            onChangeViewpoint={handleChangeViewpoint}
            audioActive={audioActive}
            onToggleAudio={handleToggleAudio}
            volume={volume}
            onVolumeChange={handleVolumeChange}
            onOpenHelp={() => {
              if (document.pointerLockElement) {
                document.exitPointerLock();
              }
              setIsHelpOpen(true);
            }}
            onExitToEntrance={handleExitToEntrance}
          />

          {/* First-Person Interaction HUD (Reticle, Nearby Exhibit Prompt & Lock Overlay) */}
          <InteractionHUD
            mode={navigationMode}
            isPointerLocked={isPointerLocked}
            nearbyExhibit={nearbyExhibit}
            exhibitDistance={exhibitDistance}
            onRequestPointerLock={handleRequestPointerLock}
            onOpenExhibit={handleInteractExhibit}
            isModalOpen={Boolean(selectedPlatform || isHelpOpen)}
          />

          {/* Exhibit Information & Inspection Drawer */}
          <ExhibitModal
            platform={selectedPlatform}
            onClose={handleCloseExhibit}
            onFocus={handleFocusPlatform}
            isInspectMode={isInspectMode}
            onToggleInspectMode={handleToggleInspect}
          />

          {/* Navigation & Controls Help Dialog */}
          <HelpModal
            isOpen={isHelpOpen}
            onClose={() => setIsHelpOpen(false)}
          />
        </>
      )}
    </main>
  );
}

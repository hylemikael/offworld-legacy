'use client';

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { MuseumScene } from './MuseumScene';
import { CameraViewpoint, ExhibitPlatformData } from '@/utils/types';
import { NavigationMode } from './camera/CameraController';

interface MuseumCanvasProps {
  mode: NavigationMode;
  currentViewpoint: CameraViewpoint;
  isInsideMuseum: boolean;
  selectedPlatform: ExhibitPlatformData | null;
  onSelectPlatform: (platform: ExhibitPlatformData | null) => void;
  onNearExhibit: (exhibit: ExhibitPlatformData | null, distance: number) => void;
  onInteractExhibit: (exhibit: ExhibitPlatformData) => void;
  onPointerLockChange: (isLocked: boolean) => void;
  onCanvasClick: () => void;
  isInspectMode?: boolean;
}

export function MuseumCanvas({
  mode,
  currentViewpoint,
  isInsideMuseum,
  selectedPlatform,
  onSelectPlatform,
  onNearExhibit,
  onInteractExhibit,
  onPointerLockChange,
  onCanvasClick,
  isInspectMode = false,
}: MuseumCanvasProps) {
  return (
    <div className="canvas-wrapper" onClick={onCanvasClick}>
      <Canvas
        shadows
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        camera={{
          fov: 55,
          near: 0.1,
          far: 350,
          position: currentViewpoint.position,
        }}
      >
        <Suspense fallback={null}>
          <MuseumScene
            mode={mode}
            currentViewpoint={currentViewpoint}
            isInsideMuseum={isInsideMuseum}
            selectedPlatform={selectedPlatform}
            onSelectPlatform={onSelectPlatform}
            onNearExhibit={onNearExhibit}
            onInteractExhibit={onInteractExhibit}
            onPointerLockChange={onPointerLockChange}
            isInspectMode={isInspectMode}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

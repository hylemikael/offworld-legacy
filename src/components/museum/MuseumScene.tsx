'use client';

import React from 'react';
import { SpaceEnvironment } from './SpaceEnvironment';
import { MuseumLighting } from './MuseumLighting';
import { CentralHall } from './architecture/CentralHall';
import { PanoramicWindowWall } from './architecture/PanoramicWindowWall';
import { GalleryWings } from './architecture/GalleryWings';
import { MoonMarsGalleries } from './architecture/MoonMarsGalleries';
import { CeilingStructure } from './architecture/CeilingStructure';
import { ExhibitionPlatform } from './exhibits/ExhibitionPlatform';
import { CameraController, NavigationMode } from './camera/CameraController';
import { EXHIBIT_PLATFORMS } from '@/data/museumData';
import { CameraViewpoint, ExhibitPlatformData } from '@/utils/types';

interface MuseumSceneProps {
  mode: NavigationMode;
  currentViewpoint: CameraViewpoint;
  isInsideMuseum: boolean;
  selectedPlatform: ExhibitPlatformData | null;
  onSelectPlatform: (platform: ExhibitPlatformData | null) => void;
  onNearExhibit: (exhibit: ExhibitPlatformData | null, distance: number) => void;
  onInteractExhibit: (exhibit: ExhibitPlatformData) => void;
  onPointerLockChange: (isLocked: boolean) => void;
  isInspectMode?: boolean;
}

export function MuseumScene({
  mode,
  currentViewpoint,
  isInsideMuseum,
  selectedPlatform,
  onSelectPlatform,
  onNearExhibit,
  onInteractExhibit,
  onPointerLockChange,
  isInspectMode = false,
}: MuseumSceneProps) {
  return (
    <>
      {/* 1. Camera Navigation Controller (First-Person & Orbit) */}
      <CameraController
        mode={mode}
        currentViewpoint={currentViewpoint}
        isInsideMuseum={isInsideMuseum}
        onNearExhibit={onNearExhibit}
        onInteractExhibit={onInteractExhibit}
        onPointerLockChange={onPointerLockChange}
      />

      {/* 2. Space Backdrop, Stars, and Earth in Orbit */}
      <SpaceEnvironment />

      {/* 3. High-Fidelity Museum Lighting System */}
      <MuseumLighting />

      {/* 4. Architectural Environment */}
      <group name="museum-architecture">
        <CentralHall />
        <PanoramicWindowWall />
        <GalleryWings />
        <MoonMarsGalleries />
        <CeilingStructure />
      </group>

      {/* 5. 5 Verified Historical NASA Exhibition Platforms */}
      <group name="exhibition-platforms">
        {EXHIBIT_PLATFORMS.map((platform) => (
          <ExhibitionPlatform
            key={platform.id}
            platform={platform}
            isSelected={selectedPlatform?.id === platform.id}
            isInspectMode={isInspectMode}
            onSelect={(p) => onSelectPlatform(p)}
          />
        ))}
      </group>
    </>
  );
}

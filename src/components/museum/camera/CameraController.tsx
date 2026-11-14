'use client';

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { CameraViewpoint, ExhibitPlatformData } from '@/utils/types';
import { FirstPersonController, PLAYER_EYE_HEIGHT } from './FirstPersonController';

export type NavigationMode = 'first_person' | 'orbit';

interface CameraControllerProps {
  mode: NavigationMode;
  currentViewpoint: CameraViewpoint;
  isInsideMuseum: boolean;
  onNearExhibit: (exhibit: ExhibitPlatformData | null, distance: number) => void;
  onInteractExhibit: (exhibit: ExhibitPlatformData) => void;
  onPointerLockChange: (isLocked: boolean) => void;
}

export function CameraController({
  mode,
  currentViewpoint,
  isInsideMuseum,
  onNearExhibit,
  onInteractExhibit,
  onPointerLockChange,
}: CameraControllerProps) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);

  const targetPosition = useRef(new THREE.Vector3(...currentViewpoint.position));
  const targetLookAt = useRef(new THREE.Vector3(...currentViewpoint.target));

  // Update target when currentViewpoint changes
  useEffect(() => {
    targetPosition.current.set(...currentViewpoint.position);
    targetLookAt.current.set(...currentViewpoint.target);

    // If in first person mode and user picked a viewpoint (e.g. quick travel), move player there at eye height
    if (mode === 'first_person' && isInsideMuseum) {
      const spawnZ = Math.min(currentViewpoint.position[2], 12.0);
      camera.position.set(currentViewpoint.position[0], PLAYER_EYE_HEIGHT, spawnZ);
    }
  }, [currentViewpoint, mode, isInsideMuseum, camera]);

  // Smooth camera position and target interpolation (Active in Orbit / Guided mode)
  useFrame((_, delta) => {
    if (mode !== 'orbit' || !isInsideMuseum) return;

    const lerpSpeed = Math.min(delta * 2.8, 0.1);
    camera.position.lerp(targetPosition.current, lerpSpeed);

    if (controlsRef.current) {
      controlsRef.current.target.lerp(targetLookAt.current, lerpSpeed);
      controlsRef.current.update();
    }
  });

  return (
    <>
      {/* First-Person Exploration Controller */}
      {mode === 'first_person' && isInsideMuseum && (
        <FirstPersonController
          isActive={isInsideMuseum && mode === 'first_person'}
          onNearExhibit={onNearExhibit}
          onInteractExhibit={onInteractExhibit}
          onPointerLockChange={onPointerLockChange}
          initialPosition={currentViewpoint.position}
        />
      )}

      {/* Orbit & Inspection Controller (Phase 1 Preserved) */}
      {mode === 'orbit' && (
        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.06}
          rotateSpeed={0.65}
          zoomSpeed={0.8}
          panSpeed={0.5}
          minDistance={1.2}
          maxDistance={28}
          maxPolarAngle={Math.PI / 2 - 0.05}
          minPolarAngle={0.15}
          enabled={isInsideMuseum && mode === 'orbit'}
        />
      )}
    </>
  );
}

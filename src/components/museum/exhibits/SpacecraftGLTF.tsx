'use client';

import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

interface SpacecraftGLTFProps {
  modelPath: string;
  isHovered?: boolean;
  isSelected?: boolean;
  isInspectMode?: boolean;
  scaleModifier?: number;
  rotationOffset?: [number, number, number];
  disableInternalRotation?: boolean;
}

export function SpacecraftGLTF({
  modelPath,
  isHovered = false,
  isSelected = false,
  isInspectMode = false,
  scaleModifier = 1.0,
  rotationOffset = [0, 0, 0],
  disableInternalRotation = false,
}: SpacecraftGLTFProps) {
  const { scene } = useGLTF(modelPath, '/draco/gltf/');
  const groupRef = useRef<THREE.Group>(null);

  // Clone scene, align bottom to zero, center horizontally, and scale to ~3.2m
  const { normalizedScene, targetScale } = useMemo(() => {
    const cloned = scene.clone(true);

    // Compute bounding box
    const box = new THREE.Box3().setFromObject(cloned);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    // Center geometry horizontally so origin (x=0, z=0) is at the center of the bounding box
    cloned.position.x -= center.x;
    cloned.position.z -= center.z;

    // Bottom alignment: align the lowest geometry vertex to y = 0
    // This guarantees the spacecraft will never clip below its mounting base height
    cloned.position.y -= box.min.y;

    // Scale up: target ~3.2 meters max dimension (60% increase over original 2.0m)
    // to give monumental museum presence and make fine engineering details crisp
    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = (3.2 / (maxDim || 1.0)) * scaleModifier;

    // Apply shadow casting & receiving across all child meshes
    cloned.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        // Ensure standard materials respond cleanly to tone mapping
        if (mesh.material) {
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((mat) => {
              mat.needsUpdate = true;
            });
          } else {
            mesh.material.needsUpdate = true;
          }
        }
      }
    });

    return { normalizedScene: cloned, targetScale: scale };
  }, [scene, scaleModifier]);

  // Gentle floating oscillation (and optional fallback rotation if not driven by parent turntable)
  useFrame((state, delta) => {
    if (groupRef.current) {
      if (!disableInternalRotation) {
        const rotSpeed = isInspectMode ? 0.45 : isHovered ? 0.35 : 0.12;
        groupRef.current.rotation.y += delta * rotSpeed;
      }

      // Gentle floating oscillation (~1.5 cm) above mounting base
      const floatOffset = Math.sin(state.clock.elapsedTime * 1.5) * 0.015;
      groupRef.current.position.y = 0.58 + floatOffset;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[0, 0.58, 0]}
      rotation={rotationOffset}
      scale={[targetScale, targetScale, targetScale]}
    >
      <primitive object={normalizedScene} />
    </group>
  );
}

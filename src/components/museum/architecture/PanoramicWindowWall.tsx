'use client';

import React from 'react';
import * as THREE from 'three';

export function PanoramicWindowWall() {
  const windowWidth = 46;
  const windowHeight = 8.5;
  const windowZ = -12.5;

  // Mullion coordinates
  const verticalMullions = [-22, -18, -14, -10, -6, -2, 2, 6, 10, 14, 18, 22];
  const horizontalMullions = [0.1, 2.8, 5.6, 8.4];

  return (
    <group name="panoramic-window-wall">
      {/* 1. Large Transparent Curtain Glass Wall */}
      <mesh position={[0, windowHeight / 2, windowZ]}>
        <boxGeometry args={[windowWidth, windowHeight, 0.05]} />
        <meshPhysicalMaterial
          color="#dbeafe"
          transparent
          opacity={0.18}
          roughness={0.03}
          metalness={0.12}
          transmission={0.88}
          ior={1.5}
          reflectivity={0.9}
        />
      </mesh>

      {/* 2. Structural Window Mullions & Frame */}
      {/* Top Header Beam */}
      <mesh position={[0, windowHeight, windowZ]} castShadow>
        <boxGeometry args={[windowWidth + 0.4, 0.4, 0.5]} />
        <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Bottom Sill Beam */}
      <mesh position={[0, 0.1, windowZ]}>
        <boxGeometry args={[windowWidth + 0.4, 0.25, 0.5]} />
        <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Vertical Mullion Posts */}
      {verticalMullions.map((xPos) => (
        <mesh key={`v-mullion-${xPos}`} position={[xPos, windowHeight / 2, windowZ]} castShadow>
          <boxGeometry args={[0.22, windowHeight, 0.35]} />
          <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.25} />
        </mesh>
      ))}

      {/* Horizontal Intermediate Mullion Ribs */}
      {horizontalMullions.map((yPos) => (
        <mesh key={`h-mullion-${yPos}`} position={[0, yPos, windowZ]}>
          <boxGeometry args={[windowWidth, 0.14, 0.22]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.25} />
        </mesh>
      ))}

      {/* Structural Support Diagonal Trusses (at left and right corner spans) */}
      <mesh position={[-22.5, windowHeight / 2, windowZ + 0.8]} rotation={[0, 0, 0.3]}>
        <boxGeometry args={[0.2, 9, 0.2]} />
        <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[22.5, windowHeight / 2, windowZ + 0.8]} rotation={[0, 0, -0.3]}>
        <boxGeometry args={[0.2, 9, 0.2]} />
        <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

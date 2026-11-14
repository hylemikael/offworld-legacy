'use client';

import React from 'react';
import * as THREE from 'three';
import { FramedWallPhotograph } from './FramedWallPhotograph';
import { WALL_PHOTOGRAPHS } from '@/data/wallPhotographsData';

export function MoonMarsGalleries() {
  const moonPhotos = WALL_PHOTOGRAPHS.filter((p) => p.gallery === 'moon');
  const marsPhotos = WALL_PHOTOGRAPHS.filter((p) => p.gallery === 'mars');

  return (
    <group name="moon-mars-galleries-architecture">
      {/* =================================================================== */}
      {/* 1. Continuous Polished Architectural Flooring (Z = 14.0 to 30.8)     */}
      {/* =================================================================== */}
      {/* Unified Polished Light-Grey Terrazzo Slab (Abuts Central Hall Floor) */}
      <mesh position={[0, -0.1, 22.4]} receiveShadow>
        <boxGeometry args={[70, 0.2, 16.8]} />
        <meshStandardMaterial
          color="#e2e8f0"
          roughness={0.22}
          metalness={0.08}
        />
      </mesh>

      {/* Architectural Brass Floor Expansion Joints (6m Grid Lines) */}
      {[-30, -24, -18, -12, -6, 6, 12, 18, 24, 30].map((gx) => (
        <mesh key={`mm-grid-x-${gx}`} position={[gx, 0.002, 22.4]}>
          <boxGeometry args={[0.02, 0.004, 16.8]} />
          <meshStandardMaterial color="#b45309" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
      {[18, 24, 30].map((gz) => (
        <mesh key={`mm-grid-z-${gz}`} position={[0, 0.002, gz]}>
          <boxGeometry args={[70, 0.004, 0.02]} />
          <meshStandardMaterial color="#b45309" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}

      {/* Trans-Planetary Corridor Threshold Inlays (Z = 19.5 & Z = 23.5) */}
      <mesh position={[0, 0.004, 19.5]}>
        <boxGeometry args={[4.2, 0.006, 0.15]} />
        <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.004, 23.5]}>
        <boxGeometry args={[4.2, 0.006, 0.15]} />
        <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* =================================================================== */}
      {/* 2. Grand Entrance Portal Archways at Z = 13.8                       */}
      {/* =================================================================== */}
      {/* WEST ENTRANCE PORTAL: THE MOON */}
      <group position={[-15, 0, 13.8]}>
        {/* Left Portal Leg */}
        <mesh position={[-7.5, 4.25, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.2, 8.5, 0.6]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Right Portal Leg */}
        <mesh position={[7.5, 4.25, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.2, 8.5, 0.6]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Top Header Lintel Beam */}
        <mesh position={[0, 7.8, 0]} castShadow receiveShadow>
          <boxGeometry args={[16.2, 1.2, 0.6]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Physical Museum Signage Header Plate */}
        <group position={[0, 7.5, -0.32]}>
          <mesh>
            <boxGeometry args={[14.2, 0.45, 0.04]} />
            <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.022]}>
            <boxGeometry args={[13.8, 0.35, 0.005]} />
            <meshStandardMaterial color="#334155" roughness={0.3} metalness={0.7} />
          </mesh>
          {/* Subtle Warm Halogen Sconce Wash */}
          <pointLight position={[0, 0.3, 0.2]} intensity={0.5} distance={3.5} color="#fffbeb" />
        </group>
      </group>

      {/* EAST ENTRANCE PORTAL: THE RED PLANET */}
      <group position={[15, 0, 13.8]}>
        {/* Left Portal Leg */}
        <mesh position={[-7.5, 4.25, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.2, 8.5, 0.6]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Right Portal Leg */}
        <mesh position={[7.5, 4.25, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.2, 8.5, 0.6]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Top Header Lintel Beam */}
        <mesh position={[0, 7.8, 0]} castShadow receiveShadow>
          <boxGeometry args={[16.2, 1.2, 0.6]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Physical Museum Signage Header Plate */}
        <group position={[0, 7.5, -0.32]}>
          <mesh>
            <boxGeometry args={[14.2, 0.45, 0.04]} />
            <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.022]}>
            <boxGeometry args={[13.8, 0.35, 0.005]} />
            <meshStandardMaterial color="#334155" roughness={0.3} metalness={0.7} />
          </mesh>
          {/* Subtle Warm Halogen Sconce Wash */}
          <pointLight position={[0, 0.3, 0.2]} intensity={0.5} distance={3.5} color="#fffbeb" />
        </group>
      </group>

      {/* =================================================================== */}
      {/* 3. Central Dividing Spine Wall & Trans-Planetary Archway (X = 0)     */}
      {/* =================================================================== */}
      {/* North Spine Segment (Z: 14 to 19.5) */}
      <mesh position={[0, 4.25, 16.75]} receiveShadow>
        <boxGeometry args={[0.5, 8.5, 5.5]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.85} metalness={0.05} />
      </mesh>

      {/* South Spine Segment (Z: 23.5 to 30.5) */}
      <mesh position={[0, 4.25, 27.0]} receiveShadow>
        <boxGeometry args={[0.5, 8.5, 7.0]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.85} metalness={0.05} />
      </mesh>

      {/* Trans-Planetary Corridor Lintel Beam (Spans over walk opening at Z = 21.5) */}
      <mesh position={[0, 7.5, 21.5]} receiveShadow>
        <boxGeometry args={[0.55, 2.0, 4.2]} />
        <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.25} />
      </mesh>

      {/* Architectural Baseboards on Dividing Spine Wall */}
      <mesh position={[-0.27, 0.075, 16.75]}>
        <boxGeometry args={[0.04, 0.15, 5.5]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh position={[0.27, 0.075, 16.75]}>
        <boxGeometry args={[0.04, 0.15, 5.5]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh position={[-0.27, 0.075, 27.0]}>
        <boxGeometry args={[0.04, 0.15, 7.0]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh position={[0.27, 0.075, 27.0]}>
        <boxGeometry args={[0.04, 0.15, 7.0]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.6} />
      </mesh>

      {/* =================================================================== */}
      {/* 4. Enclosing Perimeter Walls with Architectural Baseboards           */}
      {/* =================================================================== */}
      {/* South Back Wall (Z = 30.5, X: -35 to +35) */}
      <group position={[0, 4.25, 30.5]}>
        <mesh receiveShadow>
          <boxGeometry args={[70, 8.5, 0.6]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.85} metalness={0.05} />
        </mesh>
        {/* Architectural Baseboard along South Wall Base */}
        <mesh position={[0, -4.175, -0.32]}>
          <boxGeometry args={[70, 0.15, 0.05]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.6} />
        </mesh>
        {/* Recessed Architectural Shadow Reveal */}
        <mesh position={[0, 0.8, -0.31]}>
          <boxGeometry args={[68, 0.04, 0.02]} />
          <meshStandardMaterial color="#0f172a" roughness={0.5} metalness={0.5} />
        </mesh>
      </group>

      {/* West Gallery Wall (X = -35, Z: 13.5 to 30.5) */}
      <group position={[-35, 4.25, 22]}>
        <mesh receiveShadow>
          <boxGeometry args={[0.6, 8.5, 17]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.85} metalness={0.05} />
        </mesh>
        {/* Baseboard along West Wall */}
        <mesh position={[0.32, -4.175, 0]}>
          <boxGeometry args={[0.05, 0.15, 17]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.6} />
        </mesh>
      </group>

      {/* East Gallery Wall (X = +35, Z: 13.5 to 30.5) */}
      <group position={[35, 4.25, 22]}>
        <mesh receiveShadow>
          <boxGeometry args={[0.6, 8.5, 17]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.85} metalness={0.05} />
        </mesh>
        {/* Baseboard along East Wall */}
        <mesh position={[-0.32, -4.175, 0]}>
          <boxGeometry args={[0.05, 0.15, 17]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.6} />
        </mesh>
      </group>

      {/* =================================================================== */}
      {/* 5. Framed Wall Photographs for The Moon Gallery                     */}
      {/* =================================================================== */}
      {moonPhotos.map((photo) => (
        <FramedWallPhotograph
          key={photo.id}
          position={photo.position}
          rotation={photo.rotation}
          imageUrl={photo.imageUrl}
          title={photo.title}
          year={photo.year}
          description={photo.description}
          credit={photo.credit}
          frameWidth={photo.frameWidth}
          frameHeight={photo.frameHeight}
        />
      ))}

      {/* =================================================================== */}
      {/* 6. Framed Wall Photographs for The Red Planet Gallery               */}
      {/* =================================================================== */}
      {marsPhotos.map((photo) => (
        <FramedWallPhotograph
          key={photo.id}
          position={photo.position}
          rotation={photo.rotation}
          imageUrl={photo.imageUrl}
          title={photo.title}
          year={photo.year}
          description={photo.description}
          credit={photo.credit}
          frameWidth={photo.frameWidth}
          frameHeight={photo.frameHeight}
        />
      ))}

      {/* =================================================================== */}
      {/* 7. Realistic Ceiling Girders & Track Lighting Systems                */}
      {/* =================================================================== */}
      {[17, 21.5, 26].map((zPos) => (
        <group key={`ceiling-girder-${zPos}`} position={[0, 8.2, zPos]}>
          {/* Main Transverse Architectural Steel Box Beam */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[69.4, 0.5, 0.35]} />
            <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.3} />
          </mesh>
          {/* Black Museum Track Light Rail attached underneath */}
          <mesh position={[0, -0.28, 0]}>
            <boxGeometry args={[65, 0.06, 0.08]} />
            <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

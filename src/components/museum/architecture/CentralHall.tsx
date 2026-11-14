'use client';

import React from 'react';
import * as THREE from 'three';
import { FramedWallPhotograph } from './FramedWallPhotograph';
import { WALL_PHOTOGRAPHS } from '@/data/wallPhotographsData';

export function CentralHall() {
  const centralPhotos = WALL_PHOTOGRAPHS.filter((p) => p.gallery === 'central');

  return (
    <group name="central-hall-architecture">
      {/* =================================================================== */}
      {/* 1. Main Polished Architectural Floor (Z: -13.0 to +14.0, X: -35 to +35) */}
      {/* =================================================================== */}
      {/* Polished Architectural Light-Grey Terrazzo Slab */}
      <mesh position={[0, -0.1, 0.5]} receiveShadow>
        <boxGeometry args={[70, 0.2, 27]} />
        <meshStandardMaterial
          color="#e2e8f0"
          roughness={0.22}
          metalness={0.08}
        />
      </mesh>

      {/* Central Rotunda Floor Medallion (Granite Ring & Honed Marble Center) */}
      <mesh position={[0, 0.005, -4]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.2, 5.5, 64]} />
        <meshStandardMaterial color="#475569" metalness={0.5} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.004, -4]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[5.18, 64]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.18} metalness={0.1} />
      </mesh>
      {/* Concentric Brass Inlay Accent */}
      <mesh position={[0, 0.006, -4]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.2, 4.25, 64]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Architectural Brass Floor Expansion Joints (6m Grid Lines) */}
      {[-24, -18, -12, -6, 6, 12, 18, 24].map((gx) => (
        <mesh key={`grid-x-${gx}`} position={[gx, 0.002, 0.5]}>
          <boxGeometry args={[0.02, 0.004, 27]} />
          <meshStandardMaterial color="#b45309" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
      {[-6, 0, 6, 12].map((gz) => (
        <mesh key={`grid-z-${gz}`} position={[0, 0.002, gz]}>
          <boxGeometry args={[70, 0.004, 0.02]} />
          <meshStandardMaterial color="#b45309" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}

      {/* Architectural Threshold Divider Plate at Z = 14.0 (Transition to Moon & Mars) */}
      <mesh position={[0, 0.003, 14.0]}>
        <boxGeometry args={[70, 0.006, 0.35]} />
        <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* =================================================================== */}
      {/* 2. Rear Architectural Wall with Portals to The Moon & The Red Planet */}
      {/* =================================================================== */}
      <group position={[0, 4.25, 14]}>
        {/* Center Spine Wall Plane (Between Moon and Mars Portals) */}
        <mesh position={[0, 0, 0]} receiveShadow>
          <boxGeometry args={[12, 8.5, 0.6]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.85} metalness={0.05} />
        </mesh>

        {/* Far West Wall Segment (X: -35 to -23) */}
        <mesh position={[-29, 0, 0]} receiveShadow>
          <boxGeometry args={[12, 8.5, 0.6]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.85} metalness={0.05} />
        </mesh>

        {/* Far East Wall Segment (X: +23 to +35) */}
        <mesh position={[29, 0, 0]} receiveShadow>
          <boxGeometry args={[12, 8.5, 0.6]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.85} metalness={0.05} />
        </mesh>

        {/* West Portal Overhead Lintel (Spans walk opening to The Moon) */}
        <mesh position={[-14.5, 3.55, 0]} receiveShadow>
          <boxGeometry args={[17, 1.4, 0.6]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.85} metalness={0.05} />
        </mesh>

        {/* East Portal Overhead Lintel (Spans walk opening to The Red Planet) */}
        <mesh position={[14.5, 3.55, 0]} receiveShadow>
          <boxGeometry args={[17, 1.4, 0.6]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.85} metalness={0.05} />
        </mesh>

        {/* Architectural Baseboards along the North-facing Wall Bottom */}
        <mesh position={[0, -4.175, -0.32]}>
          <boxGeometry args={[12, 0.15, 0.05]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.6} />
        </mesh>
        <mesh position={[-29, -4.175, -0.32]}>
          <boxGeometry args={[12, 0.15, 0.05]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.6} />
        </mesh>
        <mesh position={[29, -4.175, -0.32]}>
          <boxGeometry args={[12, 0.15, 0.05]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.6} />
        </mesh>

        {/* Center Wall Architectural Shadow Reveal (Recessed Dark Gap) */}
        <mesh position={[0, 0.8, -0.31]}>
          <boxGeometry args={[11.6, 0.04, 0.03]} />
          <meshStandardMaterial color="#0f172a" roughness={0.5} metalness={0.5} />
        </mesh>

        {/* Premium Architectural Museum Signage Plaque */}
        <group position={[0, 2.5, -0.32]}>
          {/* Dark Anodized Aluminum Plate */}
          <mesh>
            <boxGeometry args={[8.5, 1.1, 0.04]} />
            <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.25} />
          </mesh>
          {/* Inlaid Satin Brass Lettering Strip */}
          <mesh position={[0, 0, 0.022]}>
            <boxGeometry args={[8.2, 0.9, 0.005]} />
            <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.7} />
          </mesh>
          {/* Subtle Halogen Sconce Wash */}
          <pointLight position={[0, 0.7, 0.2]} intensity={0.6} distance={3.5} color="#fffbeb" />
        </group>
      </group>

      {/* =================================================================== */}
      {/* 3. Framed Wall Photographs (Pioneer 10 Archival Exhibits)           */}
      {/* =================================================================== */}
      {centralPhotos.map((photo) => (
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
      {/* 4. North Architectural Structural Archways (framing central rotunda)*/}
      {/* =================================================================== */}
      {/* Left structural portal pillar */}
      <mesh position={[-7.5, 4.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.8, 8.5, 1.2]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.4} metalness={0.15} />
      </mesh>
      {/* Right structural portal pillar */}
      <mesh position={[7.5, 4.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.8, 8.5, 1.2]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.4} metalness={0.15} />
      </mesh>

      {/* Observation Balustrade / Guardrail at Glass Window Periphery */}
      <group position={[0, 0, -11.2]}>
        {/* Rail Top Bar */}
        <mesh position={[0, 1.05, 0]}>
          <boxGeometry args={[44, 0.08, 0.15]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.15} />
        </mesh>
        {/* Glass Guard Panels */}
        <mesh position={[0, 0.52, 0]}>
          <boxGeometry args={[43.8, 0.95, 0.04]} />
          <meshPhysicalMaterial
            color="#e0f2fe"
            transparent
            opacity={0.35}
            roughness={0.05}
            metalness={0.1}
            transmission={0.8}
            ior={1.45}
          />
        </mesh>
        {/* Base Kickplate */}
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[44, 0.1, 0.2]} />
          <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

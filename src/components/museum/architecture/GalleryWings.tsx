'use client';

import React from 'react';
import * as THREE from 'three';
import { FramedWallPhotograph } from './FramedWallPhotograph';
import { WALL_PHOTOGRAPHS } from '@/data/wallPhotographsData';

export function GalleryWings() {
  const alphaPhotos = WALL_PHOTOGRAPHS.filter((p) => p.gallery === 'wingAlpha');
  const betaPhotos = WALL_PHOTOGRAPHS.filter((p) => p.gallery === 'wingBeta');

  return (
    <group name="gallery-wings-architecture">
      {/* ========================================================
          WING ALPHA — DEEP SPACE & COMETS (EAST GALLERY)
          ======================================================== */}
      <group position={[20, 0, -3]}>
        {/* Entrance Portal Arch Frame */}
        <group position={[-9, 4.25, 0]}>
          {/* Top crossbeam */}
          <mesh castShadow receiveShadow position={[0, 4.0, 0]}>
            <boxGeometry args={[1.2, 0.5, 6]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.25} />
          </mesh>
          {/* Architectural Physical Wing Header Plaque */}
          <group position={[-0.61, 3.8, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <mesh>
              <boxGeometry args={[4.8, 0.35, 0.03]} />
              <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0, 0.018]}>
              <boxGeometry args={[4.6, 0.28, 0.005]} />
              <meshStandardMaterial color="#334155" roughness={0.3} metalness={0.7} />
            </mesh>
            <pointLight position={[0, 0.25, 0.2]} intensity={0.4} distance={2.5} color="#fffbeb" />
          </group>
          {/* North Portal Leg */}
          <mesh castShadow receiveShadow position={[0, 0, -3]}>
            <boxGeometry args={[1.2, 8.5, 0.5]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.25} />
          </mesh>
          {/* South Portal Leg */}
          <mesh castShadow receiveShadow position={[0, 0, 3]}>
            <boxGeometry args={[1.2, 8.5, 0.5]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.25} />
          </mesh>
        </group>

        {/* East Gallery End Wall (Terminus — seamlessly encloses gallery to the south wall) */}
        <group position={[14, 4.25, 5.5]}>
          <mesh receiveShadow>
            <boxGeometry args={[0.6, 8.5, 23]} />
            <meshStandardMaterial color="#f1f5f9" roughness={0.85} metalness={0.05} />
          </mesh>
          {/* Architectural Baseboard along East Wall */}
          <mesh position={[-0.32, -4.175, 0]}>
            <boxGeometry args={[0.05, 0.15, 23]} />
            <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.6} />
          </mesh>
        </group>

        {/* North Gallery Side Wall (White architectural partition) */}
        <group position={[2, 4.25, -6]}>
          <mesh receiveShadow>
            <boxGeometry args={[22, 8.5, 0.4]} />
            <meshStandardMaterial color="#f1f5f9" roughness={0.85} metalness={0.05} />
          </mesh>
          {/* Architectural Baseboard along North Wall */}
          <mesh position={[0, -4.175, 0.22]}>
            <boxGeometry args={[22, 0.15, 0.05]} />
            <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.6} />
          </mesh>
        </group>

        {/* Architectural Brass Inlay Expansion Line */}
        <mesh position={[2, 0.003, 3]}>
          <boxGeometry args={[20, 0.006, 0.04]} />
          <meshStandardMaterial color="#b45309" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>

      {/* ========================================================
          WING BETA — PLANETARY & LUNAR SURVEY (WEST GALLERY)
          ======================================================== */}
      <group position={[-20, 0, -3]}>
        {/* Entrance Portal Arch Frame */}
        <group position={[9, 4.25, 0]}>
          {/* Top crossbeam */}
          <mesh castShadow receiveShadow position={[0, 4.0, 0]}>
            <boxGeometry args={[1.2, 0.5, 6]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.25} />
          </mesh>
          {/* Architectural Physical Wing Header Plaque */}
          <group position={[0.61, 3.8, 0]} rotation={[0, Math.PI / 2, 0]}>
            <mesh>
              <boxGeometry args={[4.8, 0.35, 0.03]} />
              <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0, 0.018]}>
              <boxGeometry args={[4.6, 0.28, 0.005]} />
              <meshStandardMaterial color="#334155" roughness={0.3} metalness={0.7} />
            </mesh>
            <pointLight position={[0, 0.25, 0.2]} intensity={0.4} distance={2.5} color="#fffbeb" />
          </group>
          {/* North Portal Leg */}
          <mesh castShadow receiveShadow position={[0, 0, -3]}>
            <boxGeometry args={[1.2, 8.5, 0.5]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.25} />
          </mesh>
          {/* South Portal Leg */}
          <mesh castShadow receiveShadow position={[0, 0, 3]}>
            <boxGeometry args={[1.2, 8.5, 0.5]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.25} />
          </mesh>
        </group>

        {/* West Gallery End Wall (Terminus — seamlessly encloses gallery to the south wall) */}
        <group position={[-14, 4.25, 5.5]}>
          <mesh receiveShadow>
            <boxGeometry args={[0.6, 8.5, 23]} />
            <meshStandardMaterial color="#f1f5f9" roughness={0.85} metalness={0.05} />
          </mesh>
          {/* Architectural Baseboard along West Wall */}
          <mesh position={[0.32, -4.175, 0]}>
            <boxGeometry args={[0.05, 0.15, 23]} />
            <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.6} />
          </mesh>
        </group>

        {/* North Gallery Side Wall */}
        <group position={[-2, 4.25, -6]}>
          <mesh receiveShadow>
            <boxGeometry args={[22, 8.5, 0.4]} />
            <meshStandardMaterial color="#f1f5f9" roughness={0.85} metalness={0.05} />
          </mesh>
          {/* Architectural Baseboard along North Wall */}
          <mesh position={[0, -4.175, 0.22]}>
            <boxGeometry args={[22, 0.15, 0.05]} />
            <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.6} />
          </mesh>
        </group>

        {/* Distinct Rhythmic Ceiling Fins in Wing Beta (Architectural ribs) */}
        {[-8, -4, 0, 4, 8].map((xOffset) => (
          <mesh key={`beta-rib-${xOffset}`} position={[xOffset, 7.8, 0]}>
            <boxGeometry args={[0.18, 0.8, 8]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.5} roughness={0.3} />
          </mesh>
        ))}

        {/* Architectural Brass Inlay Expansion Line */}
        <mesh position={[-2, 0.003, 3]}>
          <boxGeometry args={[20, 0.006, 0.04]} />
          <meshStandardMaterial color="#b45309" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>

      {/* ========================================================
          FRAMED WALL PHOTOGRAPHS FOR WING ALPHA & WING BETA
          ======================================================== */}
      {alphaPhotos.map((photo) => (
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

      {betaPhotos.map((photo) => (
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
    </group>
  );
}

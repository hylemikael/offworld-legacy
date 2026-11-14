'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface PhoenixLanderModelProps {
  isHovered?: boolean;
  isSelected?: boolean;
  isInspectMode?: boolean;
  disableInternalRotation?: boolean;
}

export function PhoenixLanderModel({
  isHovered = false,
  isSelected = false,
  isInspectMode = false,
  disableInternalRotation = false,
}: PhoenixLanderModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      if (!disableInternalRotation) {
        const rotSpeed = isInspectMode ? 0.45 : isHovered ? 0.35 : 0.12;
        groupRef.current.rotation.y += delta * rotSpeed;
      }
      const floatOffset = Math.sin(state.clock.elapsedTime * 1.5) * 0.015;
      groupRef.current.position.y = 1.05 + floatOffset;
    }
  });

  return (
    <group ref={groupRef} position={[0, 1.05, 0]} scale={[1.05, 1.05, 1.05]}>
      {/* =================================================================== */}
      {/* 1. Main Octagonal Lander Body & Thermal Insulation Deck             */}
      {/* =================================================================== */}
      <mesh castShadow receiveShadow position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.82, 0.88, 0.38, 8]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Gold Multi-Layer Insulation (MLI) Thermal Skirt */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.84, 0.9, 0.26, 8]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Top Science Deck Plate */}
      <mesh position={[0, 0.35, 0]} receiveShadow>
        <cylinderGeometry args={[0.8, 0.82, 0.03, 8]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.3} metalness={0.5} />
      </mesh>

      {/* =================================================================== */}
      {/* 2. Dual Circular Decagonal (10-Sided) Solar Array Wings             */}
      {/* =================================================================== */}
      {[-1.5, 1.5].map((wx, wi) => (
        <group key={`solar-wing-${wi}`} position={[wx, 0.28, 0]}>
          {/* Wing Attachment Hinge Spar */}
          <mesh position={[wi === 0 ? 0.45 : -0.45, 0, 0]}>
            <boxGeometry args={[0.45, 0.03, 0.06]} />
            <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
          </mesh>
          {/* Decagonal Solar Array Disc (2.1m diameter scale) */}
          <mesh rotation={[0, 0, 0]}>
            <cylinderGeometry args={[0.85, 0.85, 0.015, 10]} />
            <meshStandardMaterial
              color="#1e1b4b"
              emissive="#1e1b4b"
              emissiveIntensity={0.25}
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
          {/* Solar Cell Radial Wedge Grid Lines */}
          {[0, Math.PI / 5, (2 * Math.PI) / 5, (3 * Math.PI) / 5, (4 * Math.PI) / 5].map((ang, ai) => (
            <mesh key={`grid-${ai}`} position={[0, 0.009, 0]} rotation={[0, ang, 0]}>
              <boxGeometry args={[1.68, 0.005, 0.01]} />
              <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.6} />
            </mesh>
          ))}
        </group>
      ))}

      {/* =================================================================== */}
      {/* 3. Three Articulated Landing Struts with Crushable Footpads         */}
      {/* =================================================================== */}
      {[0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].map((ang, li) => {
        const lx = Math.sin(ang);
        const lz = Math.cos(ang);
        return (
          <group key={`leg-${li}`}>
            {/* Primary Diagonal Strut */}
            <mesh
              castShadow
              position={[lx * 0.95, -0.15, lz * 0.95]}
              rotation={[lz * 0.5, 0, -lx * 0.5]}
            >
              <cylinderGeometry args={[0.035, 0.035, 0.95, 8]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.2} />
            </mesh>
            {/* Aluminum Honeycomb Landing Footpad */}
            <mesh castShadow receiveShadow position={[lx * 1.35, -0.48, lz * 1.35]}>
              <cylinderGeometry args={[0.22, 0.22, 0.04, 16]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.7} roughness={0.35} />
            </mesh>
          </group>
        );
      })}

      {/* =================================================================== */}
      {/* 4. Articulated Robotic Digging Arm (RA) with Permafrost Scoop       */}
      {/* =================================================================== */}
      <group position={[0.45, 0.35, -0.3]} rotation={[0, 0.6, 0]}>
        {/* Arm Base Shoulder */}
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.1, 12]} />
          <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Upper Arm Spar extending downward toward soil */}
        <mesh position={[0.35, -0.12, 0]} rotation={[0, 0, -0.45]}>
          <boxGeometry args={[0.75, 0.035, 0.04]} />
          <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Forearm Spar with motorized soil scoop and rasp blade */}
        <group position={[0.65, -0.32, 0]} rotation={[0, 0, 0.6]}>
          <mesh position={[0.25, 0, 0]}>
            <boxGeometry args={[0.55, 0.03, 0.035]} />
            <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
          </mesh>
          {/* Permafrost Excavation Scoop Head */}
          <mesh position={[0.52, -0.05, 0]} castShadow>
            <boxGeometry args={[0.16, 0.08, 0.1]} />
            <meshStandardMaterial color="#38bdf8" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      </group>

      {/* =================================================================== */}
      {/* 5. TEGA Bake Ovens, MECA Laboratory & Meteorological Mast           */}
      {/* =================================================================== */}
      {/* Thermal and Evolved Gas Analyzer (TEGA) Miniature Oven Array */}
      <group position={[-0.2, 0.38, 0.2]}>
        <mesh castShadow>
          <boxGeometry args={[0.3, 0.08, 0.35]} />
          <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Eight Oven Port Hatches */}
        {[-0.08, 0, 0.08].map((ox, oi) => (
          <mesh key={`oven-${oi}`} position={[ox, 0.05, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.02, 12]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.9} />
          </mesh>
        ))}
      </group>

      {/* Canadian Space Agency Meteorological Station (MET) Mast with LIDAR */}
      <group position={[-0.35, 0.38, -0.25]}>
        <mesh position={[0, 0.45, 0]}>
          <cylinderGeometry args={[0.015, 0.02, 0.9, 8]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} />
        </mesh>
        {/* Green Laser LIDAR Optics Pod */}
        <mesh position={[0, 0.92, 0]}>
          <boxGeometry args={[0.08, 0.08, 0.1]} />
          <meshStandardMaterial color="#10b981" emissive="#059669" emissiveIntensity={0.8} />
        </mesh>
      </group>

      {/* Surface Stereo Imager (SSI) Mast */}
      <group position={[0.15, 0.38, 0.35]}>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.018, 0.022, 0.7, 8]} />
          <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.72, 0]}>
          <boxGeometry args={[0.08, 0.06, 0.18]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

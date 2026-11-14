'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface Surveyor3ModelProps {
  isHovered?: boolean;
  isSelected?: boolean;
  isInspectMode?: boolean;
  disableInternalRotation?: boolean;
}

export function Surveyor3Model({
  isHovered = false,
  isSelected = false,
  isInspectMode = false,
  disableInternalRotation = false,
}: Surveyor3ModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      if (!disableInternalRotation) {
        const rotSpeed = isInspectMode ? 0.45 : isHovered ? 0.35 : 0.12;
        groupRef.current.rotation.y += delta * rotSpeed;
      }
      const floatOffset = Math.sin(state.clock.elapsedTime * 1.5) * 0.015;
      groupRef.current.position.y = 1.30 + floatOffset;
    }
  });

  return (
    <group ref={groupRef} position={[0, 1.30, 0]} scale={[1.025, 1.025, 1.025]}>
      {/* 1. Central Triangular Tubular Space Frame */}
      <mesh castShadow receiveShadow position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.7, 0.85, 0.55, 3]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Internal Spherical Helium & Propellant Tanks */}
      <mesh castShadow position={[0.2, 0.25, 0.1]}>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial color="#d97706" metalness={0.85} roughness={0.3} />
      </mesh>
      <mesh castShadow position={[-0.2, 0.25, 0.1]}>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial color="#d97706" metalness={0.85} roughness={0.3} />
      </mesh>
      <mesh castShadow position={[0, 0.25, -0.25]}>
        <sphereGeometry args={[0.24, 16, 16]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* 2. Three Articulated Landing Struts with Shock Absorbers & Honeycomb Footpads */}
      {[0, 1, 2].map((idx) => {
        const angle = (idx * Math.PI * 2) / 3;
        const xDir = Math.cos(angle);
        const zDir = Math.sin(angle);
        return (
          <group key={`leg-${idx}`} position={[xDir * 0.65, 0.0, zDir * 0.65]}>
            {/* Primary Diagonal Strut */}
            <mesh
              castShadow
              position={[xDir * 0.55, -0.32, zDir * 0.55]}
              rotation={[zDir * 0.5, 0, -xDir * 0.5]}
            >
              <cylinderGeometry args={[0.035, 0.035, 1.15, 8]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.2} />
            </mesh>

            {/* Shock Absorber Cylinder */}
            <mesh
              castShadow
              position={[xDir * 0.4, -0.22, zDir * 0.4]}
              rotation={[zDir * 0.5, 0, -xDir * 0.5]}
            >
              <cylinderGeometry args={[0.055, 0.055, 0.4, 8]} />
              <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.25} />
            </mesh>

            {/* Crushable Aluminum Honeycomb Landing Footpad */}
            <mesh castShadow position={[xDir * 0.95, -0.72, zDir * 0.95]}>
              <cylinderGeometry args={[0.22, 0.22, 0.06, 16]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.7} roughness={0.35} />
            </mesh>
          </group>
        );
      })}

      {/* 3. Central Mast with Planar Solar Panel & High-Gain Antenna */}
      <group position={[0, 0.5, 0]}>
        {/* Main Vertical Mast */}
        <mesh castShadow position={[0, 0.55, 0]}>
          <cylinderGeometry args={[0.035, 0.045, 1.1, 8]} />
          <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.2} />
        </mesh>

        {/* Planar High-Gain Antenna (Steerable Flat Grid) */}
        <group position={[0.22, 0.95, 0]} rotation={[0.4, 0.2, -0.3]}>
          <mesh castShadow>
            <boxGeometry args={[0.55, 0.75, 0.03]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>

        {/* Planar Solar Panel Array */}
        <group position={[-0.25, 0.9, 0]} rotation={[-0.3, 0.4, 0.2]}>
          <mesh castShadow>
            <boxGeometry args={[0.65, 0.85, 0.025]} />
            <meshStandardMaterial color="#1e3a8a" metalness={0.7} roughness={0.2} />
          </mesh>
        </group>
      </group>

      {/* 4. Vidicon Television Camera Assembly (Historic Camera retrieved by Apollo 12) */}
      <group position={[0.4, 0.42, -0.2]} rotation={[0.1, -0.4, 0]}>
        {/* Camera Cylinder Body */}
        <mesh castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.38, 16]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.75} roughness={0.3} />
        </mesh>
        {/* Steerable Top Optical Mirror */}
        <mesh position={[0, 0.21, 0]} rotation={[0.5, 0, 0]}>
          <boxGeometry args={[0.12, 0.12, 0.04]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Historical Provenance Indicator Ring */}
        <mesh position={[0, -0.05, 0]}>
          <torusGeometry args={[0.085, 0.015, 8, 24]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
      </group>

      {/* 5. Robotic Surface Sampler Scoop Arm (Pantograph linkage) */}
      <group position={[-0.35, 0.2, 0.35]} rotation={[0, 0.8, -0.35]}>
        {/* Arm Linkage Spar 1 */}
        <mesh castShadow position={[0.25, 0, 0]}>
          <boxGeometry args={[0.5, 0.03, 0.04]} />
          <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} />
        </mesh>
        {/* Arm Linkage Spar 2 (Extending downward to soil) */}
        <mesh castShadow position={[0.6, -0.22, 0]} rotation={[0, 0, -0.6]}>
          <boxGeometry args={[0.55, 0.028, 0.035]} />
          <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} />
        </mesh>
        {/* Soil Sampling Scoop */}
        <mesh castShadow position={[0.82, -0.46, 0]}>
          <boxGeometry args={[0.12, 0.1, 0.08]} />
          <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Dual Omnidirectional Whip Antenna Rods */}
      <group position={[0.55, 0.35, 0.35]}>
        <mesh rotation={[0.4, 0, 0.3]}>
          <cylinderGeometry args={[0.01, 0.01, 0.9, 8]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.15} />
        </mesh>
      </group>
      <group position={[-0.55, 0.35, -0.35]}>
        <mesh rotation={[-0.4, 0, -0.3]}>
          <cylinderGeometry args={[0.01, 0.01, 0.9, 8]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.15} />
        </mesh>
      </group>
    </group>
  );
}
